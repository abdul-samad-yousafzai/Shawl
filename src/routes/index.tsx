import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import { productsQuery, useProducts } from "@/lib/products";
import { ProductCard, btn, btnOutline } from "@/components/site";
import { categoryFromHref, settingsQuery, useSettings } from "@/lib/settings";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  loader: async ({ context }) => {
    const [, settings] = await Promise.all([
      context.queryClient.ensureQueryData(productsQuery),
      context.queryClient.ensureQueryData(settingsQuery),
    ]);
    return settings;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.branding.name ?? "CLOTHING"} — ${loaderData?.branding.tagline ?? "Modern western wear from Pakistan."}`,
      },
      {
        name: "description",
        content: loaderData?.branding.tagline ?? "Modern western wear from Pakistan.",
      },
      { property: "og:title", content: loaderData?.branding.name ?? "CLOTHING" },
      {
        property: "og:description",
        content: loaderData?.branding.tagline ?? "Modern western wear from Pakistan.",
      },
      { property: "og:site_name", content: loaderData?.branding.name ?? "CLOTHING" },
    ],
  }),
  component: Home,
});

function Home() {
  const products = useProducts();
  const settings = useSettings();
  const categories = settings.categories
    .filter((category) => category.enabled)
    .sort((a, b) => a.position - b.position);
  const visibleCategoryIds = new Set(categories.map((category) => category.id));
  const visibleProducts = products.filter((product) => visibleCategoryIds.has(product.category));
  const canShowHeroButton = (href: string) => {
    const category = categoryFromHref(href);
    return !category || visibleCategoryIds.has(category);
  };
  return (
    <div>
      <section className="relative">
        <img
          src={settings.hero.image || hero}
          alt={settings.hero.imageAlt}
          width={1600}
          height={1008}
          className="h-[78vh] w-full object-cover object-top"
        />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-foreground/50 to-transparent">
          <div className="mx-auto w-full max-w-7xl px-5 pb-16 text-primary-foreground animate-fade-in">
            {settings.hero.subtitleEnabled && <p className="eyebrow">{settings.hero.eyebrow}</p>}
            <h1 className="mt-3 max-w-2xl font-display text-5xl leading-none md:text-7xl">
              {settings.hero.heading}
            </h1>
            <div className="mt-8 flex gap-3">
              {settings.hero.primaryButton.enabled &&
                canShowHeroButton(settings.hero.primaryButton.href) && (
                  <a
                    href={settings.hero.primaryButton.href}
                    className="inline-flex bg-background px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-foreground hover:bg-cream"
                  >
                    {settings.hero.primaryButton.label}
                  </a>
                )}
              {settings.hero.secondaryButton.enabled &&
                canShowHeroButton(settings.hero.secondaryButton.href) && (
                  <a
                    href={settings.hero.secondaryButton.href}
                    className="inline-flex border border-primary-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em]"
                  >
                    {settings.hero.secondaryButton.label}
                  </a>
                )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow text-muted-foreground">Just landed</p>
            <h2 className="mt-2 text-4xl md:text-5xl">New Arrivals</h2>
          </div>
          <Link
            to="/shop"
            search={{ tag: "new" }}
            className="text-xs uppercase tracking-[0.2em] underline underline-offset-4"
          >
            View all
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {visibleProducts
            .filter((p) => p.tags.includes("new"))
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
        </div>
      </section>

      <div className="color-line mx-auto max-w-7xl opacity-60" />

      {categories.length > 0 && (
        <section className="mx-auto grid max-w-7xl gap-5 px-5 py-20 sm:grid-cols-2">
          {categories.map((category, index) => {
            const sample = visibleProducts.find((product) => product.category === category.id);
            const image = sample?.image ?? (index % 2 === 0 ? p1 : p2);
            return (
              <Link
                key={category.id}
                to="/shop"
                search={{ category: category.id }}
                className="group relative overflow-hidden"
              >
                <img
                  src={image}
                  alt={`${category.label} collection`}
                  loading="lazy"
                  width={768}
                  height={1024}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-4xl">{category.label}</h3>
                  <p className="eyebrow mt-1">Explore →</p>
                </div>
              </Link>
            );
          })}
        </section>
      )}

      <section className="bg-cream">
        <div className="mx-auto max-w-3xl px-5 py-24 text-center">
          <p className="eyebrow text-muted-foreground">Our philosophy</p>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
            Fewer pieces. Better fabric. Made to be worn for years.
          </h2>
          <Link to="/about" className={`${btnOutline} mt-8`}>
            Our story
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-4xl md:text-5xl">Best Sellers</h2>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {visibleProducts
            .filter((p) => p.tags.includes("best"))
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/shop" className={btn}>
            Shop everything
          </Link>
        </div>
      </section>
    </div>
  );
}
