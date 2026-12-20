insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'storefront-images',
  'storefront-images',
  true,
  10485760,
  array['image/avif', 'image/jpeg', 'image/png', 'image/webp']::text[]
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read storefront images" on storage.objects;
create policy "Public can read storefront images"
on storage.objects
for select
using (bucket_id = 'storefront-images');

drop policy if exists "Admins can upload storefront images" on storage.objects;
create policy "Admins can upload storefront images"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'storefront-images'
  and public.has_role(_role => 'admin', _user_id => auth.uid())
);

drop policy if exists "Admins can update storefront images" on storage.objects;
create policy "Admins can update storefront images"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'storefront-images'
  and public.has_role(_role => 'admin', _user_id => auth.uid())
)
with check (
  bucket_id = 'storefront-images'
  and public.has_role(_role => 'admin', _user_id => auth.uid())
);

drop policy if exists "Admins can delete storefront images" on storage.objects;
create policy "Admins can delete storefront images"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'storefront-images'
  and public.has_role(_role => 'admin', _user_id => auth.uid())
);
