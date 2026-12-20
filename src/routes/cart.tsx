import { createFileRoute, Link } from "@tanstack/react-router";
import { formatPKR, productsQuery, useProducts } from "@/lib/products";
import type { Product } from "@/lib/products";
import { settingsQuery, useSettings } from "@/lib/settings";
import { useStore, type CartItem } from "@/lib/store";
import { btn } from "@/components/site";

export const Route = createFileRoute("/cart")({
  staticData: { sitemap: false },
  loader: async ({ context }) => {
    const [, settings] = await Promise.all([
      context.queryClient.ensureQueryData(productsQuery),
      context.queryClient.ensureQueryData(settingsQuery),
    ]);
    return settings;
  },
  head: ({ loaderData }) => {
    const title = `Your Bag — ${loaderData?.branding.name ?? "Store"}`;
    return {
      meta: [
        { title },
        { name: "robots", content: "noindex" },
        { name: "description", content: "Review the items in your shopping bag." },
        { property: "og:title", content: title },
        { property: "og:description", content: "Review your bag." },
        { property: "og:site_name", content: loaderData?.branding.name ?? "Store" },
      ],
    };
  },
  component: Cart,
});

export function useCartTotals() {
  const { cart } = useStore();
  const products = useProducts();
  const { store } = useSettings();
  const lines: CartSummaryLine[] = cart.flatMap((i) => {
    const p = products.find((x) => x.slug === i.slug);
    return p ? [{ ...i, p, unit: p.salePrice ?? p.price }] : [];
  });
  const subtotal = lines.reduce((s, l) => s + l.unit * l.qty, 0);
  const shipping = subtotal === 0 || subtotal >= store.freeShippingOver ? 0 : store.shippingFee;
  return { lines, subtotal, shipping, total: subtotal + shipping };
}

type CartSummaryLine = CartItem & { p: Product; unit: number };

function Cart() {
  const { setQty } = useStore();
  const { lines, subtotal, shipping, total } = useCartTotals();
  if (!lines.length)
    return (
      <div className="py-32 text-center">
        <h1 className="text-5xl">Your bag is empty</h1>
        <Link to="/shop" className={`${btn} mt-8`}>
          Continue shopping
        </Link>
      </div>
    );
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[1fr_340px]">
      <div>
        <h1 className="text-5xl">Your Bag</h1>
        <div className="mt-8 divide-y divide-border border-y">
          {lines.map((l) => (
            <div key={`${l.slug}:${l.size}:${l.color ?? ""}`} className="flex gap-4 py-5">
              <img
                src={l.p.image}
                alt={l.p.name}
                loading="lazy"
                className="h-28 w-20 shrink-0 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p>{l.p.name}</p>
                <p className="text-xs text-muted-foreground">Size {l.size}</p>
                {l.color && <p className="text-xs text-muted-foreground">Color {l.color}</p>}
                <div className="mt-3 flex items-center gap-3 text-sm">
                  <button
                    onClick={() => setQty(l.slug, l.size, l.color, l.qty - 1)}
                    className="h-7 w-7 border"
                  >
                    −
                  </button>
                  {l.qty}
                  <button
                    onClick={() => setQty(l.slug, l.size, l.color, l.qty + 1)}
                    className="h-7 w-7 border"
                  >
                    +
                  </button>
                  <button
                    onClick={() => setQty(l.slug, l.size, l.color, 0)}
                    className="ml-3 text-xs underline text-muted-foreground"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="text-sm">{formatPKR(l.unit * l.qty)}</p>
            </div>
          ))}
        </div>
      </div>
      <Summary subtotal={subtotal} shipping={shipping} total={total}>
        <Link to="/checkout" className={`${btn} mt-6 w-full`}>
          Checkout
        </Link>
      </Summary>
    </div>
  );
}

export function Summary({
  subtotal,
  shipping,
  total,
  lines,
  children,
}: {
  subtotal: number;
  shipping: number;
  total: number;
  lines?: CartSummaryLine[];
  children?: React.ReactNode;
}) {
  return (
    <aside className="h-fit bg-cream p-6">
      <p className="eyebrow">Order summary</p>
      <div className="mt-5 space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatPKR(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{shipping ? formatPKR(shipping) : "Free"}</span>
        </div>
        {lines?.map((line) => (
          <div key={`${line.slug}:${line.size}:${line.color ?? ""}`} className="border-t pt-2">
            <div className="flex justify-between gap-3">
              <span>{line.p.name}</span>
              <span>{formatPKR(line.unit * line.qty)}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Size {line.size}
              {line.color ? ` · Color ${line.color}` : ""} · Qty {line.qty}
            </p>
          </div>
        ))}
        <div className="flex justify-between border-t border-foreground/20 pt-3 text-base">
          <span>Total</span>
          <span>{formatPKR(total)}</span>
        </div>
      </div>
      {children}
    </aside>
  );
}
