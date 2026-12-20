import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { productsQuery, useProducts } from "@/lib/products";
import { settingsQuery } from "@/lib/settings";
import { useStore } from "@/lib/store";
import { Price, ProductCard, btn, btnOutline } from "@/components/site";

export const Route = createFileRoute("/product/$slug")({
  staticData: { sitemap: true },
  loader: async ({ params, context }) => {
    const all = await context.queryClient.ensureQueryData(productsQuery);
    const settings = await context.queryClient.ensureQueryData(settingsQuery);
    const p = all.find((x) => x.slug === params.slug);
    if (
      !p ||
      !settings.categories.some((category) => category.id === p.category && category.enabled)
    )
      throw notFound();
    return { p, brandName: settings.branding.name };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.p;
    const brandName = loaderData.brandName;
    const t = `${p.name} — ${brandName}`;
    const ld = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      description: p.description,
      ...(p.image?.startsWith("http") ? { image: p.image } : {}),
      brand: { "@type": "Brand", name: brandName },
      offers: {
        "@type": "Offer",
        priceCurrency: "PKR",
        price: p.salePrice ?? p.price,
        availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      },
    };
    return {
      meta: [
        { title: t },
        { name: "description", content: p.description },
        { property: "og:title", content: t },
        { property: "og:description", content: p.description },
        { property: "og:type", content: "product" },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(ld) }],
    };
  },
  notFoundComponent: () => (
    <div className="py-32 text-center">
      <h1 className="text-4xl">Product not found</h1>
      <Link to="/shop" className="mt-6 inline-block underline">
        Back to shop
      </Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { p } = Route.useLoaderData();
  const { add, toggleWish, wishlist } = useStore();
  const allProducts = useProducts();
  const products = allProducts.filter((product) => product.category === p.category);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <div className="grid gap-12 md:grid-cols-2">
        <img
          src={p.image}
          alt={p.name}
          width={768}
          height={1024}
          className="aspect-[3/4] w-full bg-muted object-cover"
        />
        <div className="md:sticky md:top-32 md:self-start">
          <p className="eyebrow text-muted-foreground">{p.category}</p>
          <h1 className="mt-2 text-5xl">{p.name}</h1>
          <div className="mt-3 text-base">
            <Price p={p} />
          </div>
          {p.productCode && (
            <p className="mt-3 text-xs text-muted-foreground">Product code: {p.productCode}</p>
          )}
          <p className="mt-6 leading-relaxed text-muted-foreground">{p.description}</p>
          <p className="eyebrow mt-8">Size</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`h-11 min-w-11 border px-3 text-sm ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
              >
                {s}
              </button>
            ))}
          </div>
          {p.colors.length > 0 && (
            <>
              <p className="eyebrow mt-6">Color</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.colors.map((option) => (
                  <button
                    key={option}
                    onClick={() => setColor(option)}
                    className={`min-h-11 border px-3 text-sm ${color === option ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="mt-8 flex flex-col gap-3">
            <button
              className={btn}
              onClick={() => {
                if (!size) {
                  toast.error("Please choose a size");
                  return;
                }
                if (p.stock <= 0) {
                  toast.error("Sold out");
                  return;
                }
                if (p.colors.length > 0 && !color) {
                  toast.error("Please choose a color");
                  return;
                }
                add(p.slug, size, color || undefined);
                toast.success("Added to bag");
              }}
            >
              Add to bag
            </button>
            <button className={btnOutline} onClick={() => toggleWish(p.slug)}>
              {wishlist.includes(p.slug) ? "Saved to wishlist" : "Add to wishlist"}
            </button>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Cash on delivery · 7-day exchange · Delivery in 3–5 days
          </p>
        </div>
      </div>
      <h2 className="mt-24 text-4xl">You may also like</h2>
      <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
        {products
          .filter((x) => x.slug !== p.slug)
          .slice(0, 4)
          .map((x) => (
            <ProductCard key={x.slug} p={x} />
          ))}
      </div>
    </div>
  );
}
