import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { productsQuery, useProducts, type Product } from "@/lib/products";
import { ProductCard } from "@/components/site";
import { settingsQuery, useSettings } from "@/lib/settings";

type S = { category?: string | undefined; tag?: "new" | "best" | undefined };

export const Route = createFileRoute("/shop")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): S => ({
    category: typeof s["category"] === "string" ? s["category"] : undefined,
    tag: s["tag"] === "new" || s["tag"] === "best" ? s["tag"] : undefined,
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(productsQuery),
      context.queryClient.ensureQueryData(settingsQuery),
    ]).then(([, settings]) => settings),
  head: ({ loaderData }) => ({
    meta: [
      { title: `Shop — ${loaderData?.branding.name ?? "Store"}` },
      {
        name: "description",
        content: `Browse the full collection from ${loaderData?.branding.name ?? "our store"}.`,
      },
      { property: "og:title", content: `Shop — ${loaderData?.branding.name ?? "Store"}` },
      {
        property: "og:description",
        content: `Browse the full collection from ${loaderData?.branding.name ?? "our store"}.`,
      },
      { property: "og:site_name", content: loaderData?.branding.name ?? "Store" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { category, tag } = Route.useSearch();
  const products = useProducts();
  const categories = useSettings()
    .categories.filter((item) => item.enabled)
    .sort((a, b) => a.position - b.position);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  const visibleCategoryIds = new Set(categories.map((item) => item.id));
  let list = products.filter(
    (p) =>
      visibleCategoryIds.has(p.category) &&
      (!category || p.category === category) &&
      (!tag || p.tags.includes(tag)) &&
      p.name.toLowerCase().includes(q.toLowerCase()),
  );
  const price = (p: Product) => p.salePrice ?? p.price;
  if (sort === "low") list = [...list].sort((a, b) => price(a) - price(b));
  if (sort === "high") list = [...list].sort((a, b) => price(b) - price(a));
  const title =
    tag === "new"
      ? "New Arrivals"
      : tag === "best"
        ? "Best Sellers"
        : (categories.find((item) => item.id === category)?.label ?? "Shop All");
  const chip = (active: boolean) =>
    `px-4 py-2 text-xs uppercase tracking-[0.15em] border ${active ? "bg-primary text-primary-foreground border-primary" : "border-border"}`;
  return (
    <div className="mx-auto max-w-7xl px-5 py-14">
      <h1 className="text-5xl md:text-6xl">{title}</h1>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link to="/shop" search={{ tag }} className={chip(!category)}>
          All
        </Link>
        {categories.map((item) => (
          <Link
            key={item.id}
            to="/shop"
            search={{ category: item.id, tag }}
            className={chip(category === item.id)}
          >
            {item.label}
          </Link>
        ))}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search…"
          className="ml-auto min-w-0 border-b border-foreground bg-transparent px-1 py-2 text-sm outline-none"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-border bg-transparent px-3 py-2 text-xs uppercase tracking-wider"
        >
          <option value="featured">Featured</option>
          <option value="low">Price: Low</option>
          <option value="high">Price: High</option>
        </select>
      </div>
      <p className="mt-6 text-xs text-muted-foreground">{list.length} pieces</p>
      <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
      {list.length === 0 && (
        <p className="py-20 text-center text-muted-foreground">Nothing matches your search.</p>
      )}
    </div>
  );
}
