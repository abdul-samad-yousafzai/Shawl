create type public.app_role as enum ('admin','user');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid not null, role app_role not null, unique(user_id, role));
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create or replace function public.has_role(_user_id uuid, _role app_role) returns boolean language sql stable security definer set search_path = public as $$ select exists(select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
create policy "own roles readable" on public.user_roles for select to authenticated using (user_id = auth.uid() or public.has_role(auth.uid(),'admin'));

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.user_roles where role='admin') then
    insert into public.user_roles(user_id, role) values (new.id, 'admin');
  else
    insert into public.user_roles(user_id, role) values (new.id, 'user');
  end if;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null default 'women' check (category in ('women','men')),
  price integer not null default 0,
  sale_price integer,
  image text not null default '',
  tags text[] not null default '{}',
  sizes text[] not null default '{S,M,L}',
  description text not null default '',
  stock integer not null default 10,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant all on public.products to service_role;
alter table public.products enable row level security;
create policy "public reads active" on public.products for select to anon, authenticated using (active or public.has_role(auth.uid(),'admin'));
create policy "admin writes" on public.products for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null default ('CL' || floor(random()*90000+10000)::int),
  customer_name text not null,
  phone text not null,
  email text,
  address text not null,
  city text not null,
  payment text not null default 'cod',
  items jsonb not null default '[]',
  subtotal integer not null default 0,
  shipping integer not null default 0,
  total integer not null default 0,
  status text not null default 'pending' check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  created_at timestamptz not null default now()
);
grant insert on public.orders to anon, authenticated;
grant select, update, delete on public.orders to authenticated;
grant all on public.orders to service_role;
alter table public.orders enable row level security;
create policy "anyone places order" on public.orders for insert to anon, authenticated with check (status = 'pending');
create policy "admin reads orders" on public.orders for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admin updates orders" on public.orders for update to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admin deletes orders" on public.orders for delete to authenticated using (public.has_role(auth.uid(),'admin'));

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, message text not null,
  created_at timestamptz not null default now()
);
grant insert on public.messages to anon, authenticated;
grant select, delete on public.messages to authenticated;
grant all on public.messages to service_role;
alter table public.messages enable row level security;
create policy "anyone sends" on public.messages for insert to anon, authenticated with check (true);
create policy "admin reads msgs" on public.messages for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admin deletes msgs" on public.messages for delete to authenticated using (public.has_role(auth.uid(),'admin'));

create table public.site_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
grant select on public.site_settings to anon, authenticated;
grant update, insert on public.site_settings to authenticated;
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "public reads settings" on public.site_settings for select to anon, authenticated using (true);
create policy "admin updates settings" on public.site_settings for update to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admin inserts settings" on public.site_settings for insert to authenticated with check (public.has_role(auth.uid(),'admin'));
insert into public.site_settings(id, data) values (1, '{}');

create policy "admin read product images" on storage.objects for select to authenticated using (bucket_id = 'products' and public.has_role(auth.uid(),'admin'));
create policy "admin upload product images" on storage.objects for insert to authenticated with check (bucket_id = 'products' and public.has_role(auth.uid(),'admin'));
create policy "admin delete product images" on storage.objects for delete to authenticated using (bucket_id = 'products' and public.has_role(auth.uid(),'admin'));

insert into public.products (slug,name,category,price,sale_price,image,tags,sizes,description) values
('cloud-knit-sweater','Cloud Knit Sweater','women',6490,null,'local:p1','{new,best}','{XS,S,M,L}','An oversized chunky knit in soft cream, cut for relaxed layering.'),
('navy-overshirt','Navy Wool Overshirt','men',7990,5990,'local:p2','{best}','{S,M,L,XL}','A structured deep-navy overshirt with a single chest pocket.'),
('satin-slip-dress','Satin Slip Dress','women',8990,null,'local:p3','{new}','{XS,S,M,L}','A bias-cut black satin midi, made to pair with a long trench.'),
('linen-blazer','Linen Blazer','men',11990,null,'local:hero','{new,best}','{S,M,L,XL}','Unlined natural linen tailoring for warm Lahore evenings.'),
('wide-leg-trousers','Pleated Wide-Leg Trousers','women',5490,4290,'local:p1','{best}','{XS,S,M,L}','High-rise pleated trousers in warm beige suiting.'),
('black-tailored-trousers','Tailored Black Trousers','men',5990,null,'local:p2','{new}','{30,32,34,36}','Clean straight-leg trousers with a pressed crease.');