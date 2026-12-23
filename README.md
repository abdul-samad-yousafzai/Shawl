# E-commerce Store

A responsive clothing storefront with a Supabase-backed admin panel.

## Requirements

- Node.js 20+
- A Supabase project with the existing storefront schema

## Configure

Copy the following values into `.env` for local development and into your deployment environment:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
SITE_URL=https://your-store.example
```

The `VITE_` variables are used by the browser client. The unprefixed Supabase variables are used by server-side functions and the sitemap. Set `SITE_URL` to the canonical public URL of the deployed store.

Apply the SQL migrations in `supabase/migrations` to the existing database before using database-generated order and product codes, color-aware order snapshots, payment controls, and image uploads. The short-product-codes migration assigns unique `SKU-####` codes to products and configures the database to generate short codes for new products; it does not change order snapshots. Migrations preserve other store data and order items; image uploads reuse the `products` bucket, which is created only if absent. The order migration only corrects duplicate order codes if any exist. Keep Supabase Row Level Security enabled; admin access is controlled by the `user_roles` table and the `has_role` function.

## Run and deploy

```sh
npm install
npm run dev
npm run build
npm start
```

The production server is generated in `.output`. Deploy it to a Node.js host with the environment variables above. The first account created through `/admin/login` receives the admin role through the database trigger; subsequent accounts do not.

## Admin

Visit `/admin/login` to sign in. Admin users can manage products, orders, appearance, categories, navigation, homepage content, and store branding. Public pages do not link to the admin area.
