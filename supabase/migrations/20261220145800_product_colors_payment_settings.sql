alter table public.products
  add column if not exists colors text[] not null default '{}'::text[];

update public.products
set colors = '{}'::text[]
where colors is null;

alter table public.products
  alter column colors set default '{}'::text[],
  alter column colors set not null;

update public.site_settings
set data = jsonb_set(
  coalesce(data, '{}'::jsonb),
  '{payments}',
  coalesce(data -> 'payments', '{}'::jsonb)
    || jsonb_build_object(
      'branchCode', coalesce(data #> '{payments,branchCode}', '""'::jsonb),
      'instructions', coalesce(data #> '{payments,instructions}', '""'::jsonb)
    ),
  true
);

alter table public.site_settings enable row level security;

revoke insert, update, delete, truncate, references, trigger
on table public.site_settings
from anon;
revoke delete on table public.site_settings from authenticated;
grant select on table public.site_settings to anon, authenticated;
grant insert, update on table public.site_settings to authenticated;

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
with check (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false));

drop policy if exists site_settings_admin_insert_guard on public.site_settings;
create policy site_settings_admin_insert_guard
on public.site_settings
as restrictive
for insert
to public
with check (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false));

drop policy if exists site_settings_admin_update on public.site_settings;
create policy site_settings_admin_update
on public.site_settings
for update
to authenticated
using (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false))
with check (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false));

drop policy if exists site_settings_admin_update_guard on public.site_settings;
create policy site_settings_admin_update_guard
on public.site_settings
as restrictive
for update
to public
using (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false))
with check (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false));

alter table public.orders enable row level security;

revoke all on table public.orders from anon;
revoke insert, delete on table public.orders from authenticated;
grant select, update on table public.orders to authenticated;

drop policy if exists orders_admin_select on public.orders;
create policy orders_admin_select
on public.orders
for select
to authenticated
using (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false));

drop policy if exists orders_admin_select_guard on public.orders;
create policy orders_admin_select_guard
on public.orders
as restrictive
for select
to public
using (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false));

drop policy if exists orders_admin_update on public.orders;
create policy orders_admin_update
on public.orders
for update
to authenticated
using (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false))
with check (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false));

drop policy if exists orders_admin_update_guard on public.orders;
create policy orders_admin_update_guard
on public.orders
as restrictive
for update
to public
using (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false))
with check (coalesce(public.has_role(_role => 'admin', _user_id => auth.uid()), false));

notify pgrst, 'reload schema';
