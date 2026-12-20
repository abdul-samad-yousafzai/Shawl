import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

type StorefrontProduct = Pick<
  Database["public"]["Tables"]["products"]["Row"],
  | "id"
  | "slug"
  | "name"
  | "product_code"
  | "category"
  | "price"
  | "sale_price"
  | "image"
  | "tags"
  | "sizes"
  | "colors"
  | "description"
  | "stock"
>;

let missingProductCodeWarningLogged = false;

function publicClient() {
  const key =
    import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] || process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const url = import.meta.env["VITE_SUPABASE_URL"] || process.env["SUPABASE_URL"]!;
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
          h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const fetchProducts = createServerFn({ method: "GET" }).handler(async () => {
  const client = publicClient();
  const { data, error } = await client
    .from("products")
    .select(
      "id,slug,name,product_code,category,price,sale_price,image,tags,sizes,colors,description,stock",
    )
    .eq("active", true)
    .order("created_at", { ascending: true });

  if (!error) return data;
  if (error.code !== "42703" || !error.message.includes("products.product_code")) throw error;

  if (!missingProductCodeWarningLogged) {
    missingProductCodeWarningLogged = true;
    console.error(
      "[Storefront] The database is missing products.product_code. Apply the pending Supabase migrations to enable SKUs and order placement.",
    );
  }

  const legacy = await client
    .from("products")
    .select("id,slug,name,category,price,sale_price,image,tags,sizes,description,stock")
    .eq("active", true)
    .order("created_at", { ascending: true });
  if (legacy.error) throw legacy.error;

  return legacy.data.map((product): StorefrontProduct => ({
    ...product,
    product_code: "",
    colors: [],
  }));
});

export const fetchSettings = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await publicClient()
    .from("site_settings")
    .select("data")
    .eq("id", 1)
    .maybeSingle();
  if (error) throw error;
  return JSON.stringify(data?.data ?? {});
});
