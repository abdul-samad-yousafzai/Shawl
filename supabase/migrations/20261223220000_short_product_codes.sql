begin;

lock table public.products in access exclusive mode;

create sequence if not exists public.products_product_code_seq;

do $$
declare
  next_code bigint;
begin
  select greatest(coalesce(max(substring(product_code from 5)::bigint), 1000), 1000) + 1
  into next_code
  from public.products
  where product_code ~ '^SKU-[0-9]{1,18}$';

  with products_to_renumber as (
    select id, row_number() over (order by created_at, id) as code_offset
    from public.products
    where product_code !~ '^SKU-[0-9]{4,18}$'
  ),
  assigned_codes as (
    select
      id,
      next_code + code_offset - 1 as code_number
    from products_to_renumber
  )
  update public.products as products
  set product_code = 'SKU-' || case
    when assigned_codes.code_number < 10000
      then lpad(assigned_codes.code_number::text, 4, '0')
    else assigned_codes.code_number::text
  end
  from assigned_codes
  where products.id = assigned_codes.id;

  select greatest(coalesce(max(substring(product_code from 5)::bigint), 1000), 1000) + 1
  into next_code
  from public.products
  where product_code ~ '^SKU-[0-9]{1,18}$';

  perform setval('public.products_product_code_seq', next_code, false);
end;
$$;

create or replace function public.generate_product_code()
returns text
language sql
volatile
set search_path = pg_temp
as $$
  select 'SKU-' || case
    when generated.code_number < 10000
      then lpad(generated.code_number::text, 4, '0')
    else generated.code_number::text
  end
  from (
    select nextval('public.products_product_code_seq'::regclass) as code_number
  ) as generated;
$$;

revoke all on function public.generate_product_code() from public;
grant execute on function public.generate_product_code() to authenticated, service_role;
grant usage on sequence public.products_product_code_seq to authenticated, service_role;

alter table public.products
  alter column product_code set default public.generate_product_code();

commit;
