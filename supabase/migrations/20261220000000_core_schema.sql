do $$
begin
  create type public.app_role as enum ('admin', 'user');
exception
  when duplicate_object then null;
end;
$$;

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);

create or replace function public.has_role(_role public.app_role, _user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id and role = _role
  );
$$;

revoke all on function public.has_role(public.app_role, uuid) from public;
grant execute on function public.has_role(public.app_role, uuid) to anon, authenticated;

create or replace function public.assign_initial_admin_role()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  assigned_role public.app_role;
begin
  perform pg_advisory_xact_lock(hashtext('pixel-perfect-initial-admin'));

  if exists (select 1 from public.user_roles where role = 'admin') then
    assigned_role := 'user';
  else
    assigned_role := 'admin';
  end if;

  insert into public.user_roles (user_id, role)
  values (new.id, assigned_role)
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_assign_initial_role on auth.users;
create trigger on_auth_user_created_assign_initial_role
after insert on auth.users
for each row
execute function public.assign_initial_admin_role();

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  product_code text not null default ('SKU-' || upper(replace(gen_random_uuid()::text, '-', ''))),
  name text not null,
  slug text not null unique,
  category text not null default 'men',
  description text not null default '',
  price integer not null default 0 check (price >= 0),
  sale_price integer check (sale_price is null or sale_price >= 0),
  image text not null default '',
  tags text[] not null default '{}'::text[],
  sizes text[] not null default '{}'::text[],
  colors text[] not null default '{}'::text[],
  stock integer not null default 0 check (stock >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_product_code_key unique (product_code)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null default ('CL-' || upper(replace(gen_random_uuid()::text, '-', ''))),
  customer_name text not null,
  phone text not null,
  email text,
  address text not null,
  city text not null,
  payment text not null default 'cod' check (payment in ('cod', 'bank')),
  items jsonb not null default '[]'::jsonb check (jsonb_typeof(items) = 'array'),
  subtotal integer not null default 0 check (subtotal >= 0),
  shipping integer not null default 0 check (shipping >= 0),
  total integer not null default 0 check (total >= 0),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'rejected')),
  payment_status text
    check (payment_status is null or payment_status in ('pending_verification', 'verified', 'rejected')),
  sender_account_name text,
  transaction_number text,
  payment_reference text,
  created_at timestamptz not null default now(),
  constraint orders_order_number_key unique (order_number)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now(),
  constraint messages_name_length check (char_length(name) between 1 and 120),
  constraint messages_email_length check (char_length(email) between 3 and 254),
  constraint messages_body_length check (char_length(message) between 1 and 5000)
);

create table if not exists public.site_settings (
  id integer primary key check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists products_active_created_at_idx
  on public.products (active, created_at);
create index if not exists orders_created_at_idx
  on public.orders (created_at desc);
create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

alter table public.user_roles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.messages enable row level security;
alter table public.site_settings enable row level security;

grant usage on schema public to anon, authenticated;

revoke all on table public.user_roles from anon, authenticated;

revoke all on table public.products from anon, authenticated;
grant select on table public.products to anon, authenticated;
grant insert, update, delete on table public.products to authenticated;

revoke all on table public.orders from anon, authenticated;
grant select, update on table public.orders to authenticated;

revoke all on table public.messages from anon, authenticated;
grant insert on table public.messages to anon, authenticated;
grant select, delete on table public.messages to authenticated;

revoke all on table public.site_settings from anon, authenticated;
grant select on table public.site_settings to anon, authenticated;
grant insert, update on table public.site_settings to authenticated;

drop policy if exists products_public_read on public.products;
create policy products_public_read
on public.products
for select
to anon, authenticated
using (active);

drop policy if exists products_admin_select on public.products;
create policy products_admin_select
on public.products
for select
to authenticated
using (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists products_admin_insert on public.products;
create policy products_admin_insert
on public.products
for insert
to authenticated
with check (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists products_admin_update on public.products;
create policy products_admin_update
on public.products
for update
to authenticated
using (coalesce(public.has_role('admin', auth.uid()), false))
with check (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists products_admin_delete on public.products;
create policy products_admin_delete
on public.products
for delete
to authenticated
using (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists products_admin_insert_guard on public.products;
create policy products_admin_insert_guard
on public.products
as restrictive
for insert
to public
with check (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists products_admin_update_guard on public.products;
create policy products_admin_update_guard
on public.products
as restrictive
for update
to public
using (coalesce(public.has_role('admin', auth.uid()), false))
with check (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists products_admin_delete_guard on public.products;
create policy products_admin_delete_guard
on public.products
as restrictive
for delete
to public
using (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists orders_admin_select on public.orders;
create policy orders_admin_select
on public.orders
for select
to authenticated
using (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists orders_admin_update on public.orders;
create policy orders_admin_update
on public.orders
for update
to authenticated
using (coalesce(public.has_role('admin', auth.uid()), false))
with check (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists messages_public_insert on public.messages;
create policy messages_public_insert
on public.messages
for insert
to anon, authenticated
with check (true);

drop policy if exists messages_admin_select on public.messages;
create policy messages_admin_select
on public.messages
for select
to authenticated
using (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists messages_admin_select_guard on public.messages;
create policy messages_admin_select_guard
on public.messages
as restrictive
for select
to public
using (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists messages_admin_delete on public.messages;
create policy messages_admin_delete
on public.messages
for delete
to authenticated
using (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists messages_admin_delete_guard on public.messages;
create policy messages_admin_delete_guard
on public.messages
as restrictive
for delete
to public
using (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists site_settings_public_read on public.site_settings;
create policy site_settings_public_read
on public.site_settings
for select
to anon, authenticated
using (true);

drop policy if exists site_settings_admin_insert on public.site_settings;
create policy site_settings_admin_insert
on public.site_settings
for insert
to authenticated
with check (coalesce(public.has_role('admin', auth.uid()), false));

drop policy if exists site_settings_admin_update on public.site_settings;
create policy site_settings_admin_update
on public.site_settings
for update
to authenticated
using (coalesce(public.has_role('admin', auth.uid()), false))
with check (coalesce(public.has_role('admin', auth.uid()), false));

notify pgrst, 'reload schema';
