insert into storage.buckets (id, name, public)
values ('products', 'products', false)
on conflict (id) do nothing;

drop policy if exists "Admins can read product image objects" on storage.objects;
create policy "Admins can read product image objects"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'products'
  and public.has_role(_role => 'admin', _user_id => auth.uid())
);

drop policy if exists "Admins can upload product image objects" on storage.objects;
create policy "Admins can upload product image objects"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'products'
  and public.has_role(_role => 'admin', _user_id => auth.uid())
);

drop policy if exists "Admins can update product image objects" on storage.objects;
create policy "Admins can update product image objects"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'products'
  and public.has_role(_role => 'admin', _user_id => auth.uid())
)
with check (
  bucket_id = 'products'
  and public.has_role(_role => 'admin', _user_id => auth.uid())
);

drop policy if exists "Admins can delete product image objects" on storage.objects;
create policy "Admins can delete product image objects"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'products'
  and public.has_role(_role => 'admin', _user_id => auth.uid())
);
