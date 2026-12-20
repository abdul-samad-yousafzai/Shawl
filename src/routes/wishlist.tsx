import { createFileRoute, Link } from "@tanstack/react-router";
import { productsQuery, useProducts } from "@/lib/products";
import { settingsQuery, useSettings } from "@/lib/settings";
import { useStore } from "@/lib/store";
import { ProductCard, btn } from "@/components/site";

export const Route = createFileRoute("/wishlist")({
  staticData: { sitemap: false },
  loader: async ({ context }) => {
    const [, settings] = await Promise.all([
      context.queryClient.ensureQueryData(productsQuery),
      context.queryClient.ensureQueryData(settingsQuery),
    ]);
    return settings;
  },
  head: ({ loaderData }) => {
    const title = `Wishlist — ${loaderData?.branding.name ?? "Store"}`;
    return {
      meta: [
        { title },
        { name: "robots", content: "noindex" },
        { name: "description", content: "Pieces you've saved for later." },
        { property: "og:title", content: title },
        { property: "og:description", content: "Your saved pieces." },
        { property: "og:site_name", content: loaderData?.branding.name ?? "Store" },
      ],
    };
  },
  component: Wishlist,
});

function Wishlist() {
  const { wishlist } = useStore();
  const products = useProducts();
  const categories = new Set(
    useSettings()
      .categories.filter((category) => category.enabled)
      .map((category) => category.id),
  );
  const list = products.filter((p) => wishlist.includes(p.slug) && categories.has(p.category));
  return (
    <div className="mx-auto max-w-7xl px-5 py-14">
      <h1 className="text-5xl">Wishlist</h1>
      {list.length ? (
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-muted-foreground">No saved pieces yet.</p>
          <Link to="/shop" className={`${btn} mt-6`}>
            Browse
          </Link>
        </div>
      )}
    </div>
  );
}
