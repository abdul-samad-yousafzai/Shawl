alter table public.products
  add column if not exists product_code text,
  add column if not exists colors text[] not null default '{}';

update public.products
set product_code = 'SKU-' || upper(replace(gen_random_uuid()::text, '-', ''))
where product_code is null or btrim(product_code) = '';

alter table public.products
  alter column product_code
  set default ('SKU-' || upper(replace(gen_random_uuid()::text, '-', '')));

alter table public.products
  alter column product_code set not null;

update public.orders as orders
set items = coalesce(
  (
    select jsonb_agg(
      case
        when jsonb_typeof(order_item.item) is distinct from 'object' then order_item.item
        when products.id is null then order_item.item
        else order_item.item || jsonb_strip_nulls(jsonb_build_object(
          'product_code', coalesce(nullif(order_item.item ->> 'product_code', ''), products.product_code),
          'image', coalesce(nullif(order_item.item ->> 'image', ''), products.image)
        ))
      end
      order by order_item.ordinality
    )
    from jsonb_array_elements(orders.items) with ordinality as order_item(item, ordinality)
    left join public.products as products on products.slug = order_item.item ->> 'slug'
  ),
  orders.items
)
where jsonb_typeof(orders.items) = 'array';

alter table public.orders
  add column if not exists payment_status text,
  add column if not exists sender_account_name text,
  add column if not exists transaction_number text,
  add column if not exists payment_reference text;

update public.orders
set payment_status = 'pending_verification'
where payment = 'bank' and payment_status is null;

alter table public.orders
  drop constraint if exists orders_status_check;

alter table public.orders
  add constraint orders_status_check
  check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'rejected'));

alter table public.orders
  drop constraint if exists orders_payment_status_check;

alter table public.orders
  add constraint orders_payment_status_check
  check (payment_status is null or payment_status in ('pending_verification', 'verified', 'rejected'));

create or replace function public.require_admin_payment_review()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if new.payment_status is distinct from old.payment_status
    and not coalesce(
      public.has_role(_role => 'admin', _user_id => auth.uid()),
      false
    )
  then
    raise exception 'Only admins can update payment verification' using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists orders_payment_status_admin_only on public.orders;
create trigger orders_payment_status_admin_only
before update of payment_status on public.orders
for each row
execute function public.require_admin_payment_review();

drop function if exists public.place_order(text, text, text, text, text, text, jsonb, integer, integer, integer);

create or replace function public.place_order(
  _customer_name text,
  _phone text,
  _email text,
  _address text,
  _city text,
  _payment text,
  _items jsonb,
  _sender_account_name text,
  _transaction_number text,
  _payment_reference text
)
returns text
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  generated_order_number text;
  settings_data jsonb;
  payment_settings jsonb;
  item_input jsonb;
  item_snapshot jsonb;
  item_snapshots jsonb := '[]'::jsonb;
  product_row public.products%rowtype;
  item_slug text;
  item_size text;
  item_color text;
  item_quantity integer;
  item_unit_price integer;
  item_total integer;
  subtotal_amount integer := 0;
  shipping_amount integer;
  total_amount integer;
  free_shipping_over integer;
  configured_shipping_fee integer;
  is_cod_enabled boolean;
  is_bank_enabled boolean;
begin
  if nullif(btrim(_customer_name), '') is null or char_length(_customer_name) > 100
    or nullif(btrim(_phone), '') is null or char_length(_phone) > 20
    or nullif(btrim(_address), '') is null or char_length(_address) > 300
    or nullif(btrim(_city), '') is null or char_length(_city) > 80
    or (_email is not null and char_length(_email) > 255)
  then
    raise exception 'Invalid customer or delivery details' using errcode = '22023';
  end if;

  if jsonb_typeof(_items) is distinct from 'array' then
    raise exception 'Order items must be an array' using errcode = '22023';
  end if;
  if jsonb_array_length(_items) = 0 or jsonb_array_length(_items) > 50 then
    raise exception 'Order must contain between 1 and 50 items' using errcode = '22023';
  end if;

  select data into settings_data
  from public.site_settings
  where id = 1;

  payment_settings := coalesce(settings_data -> 'payments', '{}'::jsonb);
  is_cod_enabled := coalesce((payment_settings ->> 'codEnabled')::boolean, true);
  is_bank_enabled := coalesce((payment_settings ->> 'bankEnabled')::boolean, false);

  if _payment is null then
    raise exception 'Invalid payment method' using errcode = '22023';
  elsif _payment = 'cod' and not is_cod_enabled then
    raise exception 'Cash on delivery is currently unavailable' using errcode = '22023';
  elsif _payment = 'bank' and not is_bank_enabled then
    raise exception 'Online bank payment is currently unavailable' using errcode = '22023';
  elsif _payment not in ('cod', 'bank') then
    raise exception 'Invalid payment method' using errcode = '22023';
  end if;

  if _payment = 'bank' then
    if nullif(btrim(_sender_account_name), '') is null
      or char_length(_sender_account_name) > 120
      or (_transaction_number is not null and char_length(_transaction_number) > 100)
      or (_payment_reference is not null and char_length(_payment_reference) > 100)
      or nullif(btrim(payment_settings ->> 'bankName'), '') is null
      or nullif(btrim(payment_settings ->> 'accountHolder'), '') is null
      or nullif(btrim(payment_settings ->> 'accountNumber'), '') is null
      or nullif(btrim(payment_settings ->> 'iban'), '') is null
    then
      raise exception 'Bank payment details or sender account name are incomplete' using errcode = '22023';
    end if;
  end if;

  for item_input in
    select value from jsonb_array_elements(_items)
  loop
    if jsonb_typeof(item_input) is distinct from 'object' then
      raise exception 'Invalid order item' using errcode = '22023';
    end if;

    item_slug := nullif(btrim(item_input ->> 'slug'), '');
    item_size := nullif(btrim(item_input ->> 'size'), '');
    item_color := nullif(btrim(item_input ->> 'color'), '');

    if item_slug is null or char_length(item_slug) > 160
      or item_size is null or char_length(item_size) > 40
      or coalesce(item_input ->> 'qty', '') !~ '^[1-9][0-9]{0,2}$'
    then
      raise exception 'Invalid product, size, or quantity' using errcode = '22023';
    end if;
    item_quantity := (item_input ->> 'qty')::integer;

    select * into product_row
    from public.products
    where slug = item_slug and active = true
    for share;

    if not found then
      raise exception 'A product in this order is no longer available' using errcode = '22023';
    end if;
    if not coalesce(item_size = any(product_row.sizes), false) then
      raise exception 'A selected product size is unavailable' using errcode = '22023';
    end if;
    if cardinality(product_row.colors) > 0 then
      if item_color is null or not coalesce(item_color = any(product_row.colors), false) then
        raise exception 'A selected product color is unavailable' using errcode = '22023';
      end if;
    else
      item_color := null;
    end if;

    item_unit_price := round(coalesce(product_row.sale_price, product_row.price))::integer;
    item_total := item_unit_price * item_quantity;
    subtotal_amount := subtotal_amount + item_total;
    item_snapshot := jsonb_build_object(
      'slug', product_row.slug,
      'name', product_row.name,
      'product_code', product_row.product_code,
      'image', product_row.image,
      'size', item_size,
      'color', item_color,
      'qty', item_quantity,
      'unit_price', item_unit_price,
      'total_price', item_total
    );
    item_snapshots := item_snapshots || jsonb_build_array(item_snapshot);
  end loop;

  free_shipping_over := round(coalesce((settings_data #>> '{store,freeShippingOver}')::numeric, 5000))::integer;
  configured_shipping_fee := round(coalesce((settings_data #>> '{store,shippingFee}')::numeric, 250))::integer;
  if free_shipping_over < 0 or configured_shipping_fee < 0 then
    raise exception 'Invalid store delivery settings' using errcode = '22023';
  end if;
  shipping_amount := case
    when subtotal_amount = 0 or subtotal_amount >= free_shipping_over then 0
    else configured_shipping_fee
  end;
  total_amount := subtotal_amount + shipping_amount;

  insert into public.orders (
    customer_name, phone, email, address, city, payment, items, subtotal, shipping, total,
    payment_status, sender_account_name, transaction_number, payment_reference
  )
  values (
    btrim(_customer_name), btrim(_phone), nullif(btrim(_email), ''), btrim(_address), btrim(_city),
    _payment, item_snapshots, subtotal_amount, shipping_amount, total_amount,
    case when _payment = 'bank' then 'pending_verification' else null end,
    case when _payment = 'bank' then btrim(_sender_account_name) else null end,
    case when _payment = 'bank' then nullif(btrim(_transaction_number), '') else null end,
    case when _payment = 'bank' then nullif(btrim(_payment_reference), '') else null end
  )
  returning order_number into generated_order_number;

  return generated_order_number;
end;
$$;

revoke all on function public.place_order(text, text, text, text, text, text, jsonb, text, text, text) from public;
grant execute on function public.place_order(text, text, text, text, text, text, jsonb, text, text, text) to anon, authenticated;

revoke insert on public.orders from anon, authenticated;
