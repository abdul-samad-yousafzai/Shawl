alter table public.products
  drop constraint if exists products_category_check;

alter table public.products
  add constraint products_category_check
  check (category ~ '^[a-z0-9]+(-[a-z0-9]+)*$');

with ranked_orders as (
  select id, row_number() over (partition by order_number order by created_at, id) as duplicate_number
  from public.orders
)
update public.orders as orders
set order_number = 'CL-' || upper(replace(gen_random_uuid()::text, '-', ''))
from ranked_orders
where ranked_orders.id = orders.id
  and ranked_orders.duplicate_number > 1;

alter table public.orders
  alter column order_number
  set default ('CL-' || upper(replace(gen_random_uuid()::text, '-', '')));

create unique index if not exists orders_order_number_unique
  on public.orders (order_number);

alter table public.orders
  drop constraint if exists orders_status_check;

alter table public.orders
  add constraint orders_status_check
  check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'));

create or replace function public.place_order(
  _customer_name text,
  _phone text,
  _email text,
  _address text,
  _city text,
  _payment text,
  _items jsonb,
  _subtotal integer,
  _shipping integer,
  _total integer
)
returns text
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  generated_order_number text;
begin
  if nullif(trim(_customer_name), '') is null or char_length(_customer_name) > 100
    or nullif(trim(_phone), '') is null or char_length(_phone) > 20
    or nullif(trim(_address), '') is null or char_length(_address) > 300
    or nullif(trim(_city), '') is null or char_length(_city) > 80
    or (_email is not null and char_length(_email) > 255)
    or _payment is null or _payment not in ('cod', 'bank')
    or _subtotal is null or _subtotal < 0
    or _shipping is null or _shipping < 0
    or _total is null or _total <> _subtotal + _shipping
  then
    raise exception 'Invalid order details' using errcode = '22023';
  end if;

  if jsonb_typeof(_items) is distinct from 'array' then
    raise exception 'Order items must be an array' using errcode = '22023';
  end if;

  if jsonb_array_length(_items) = 0 then
    raise exception 'Order must contain at least one item' using errcode = '22023';
  end if;

  insert into public.orders (
    customer_name, phone, email, address, city, payment, items, subtotal, shipping, total
  )
  values (
    trim(_customer_name), trim(_phone), nullif(trim(_email), ''), trim(_address), trim(_city),
    _payment, _items, _subtotal, _shipping, _total
  )
  returning order_number into generated_order_number;

  return generated_order_number;
end;
$$;

revoke all on function public.place_order(text, text, text, text, text, text, jsonb, integer, integer, integer) from public;
grant execute on function public.place_order(text, text, text, text, text, text, jsonb, integer, integer, integer) to anon, authenticated;
