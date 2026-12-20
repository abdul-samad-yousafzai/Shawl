import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = { slug: string; size: string; color?: string; qty: number };
type Store = {
  cart: CartItem[];
  wishlist: string[];
  add: (slug: string, size: string, color?: string) => void;
  setQty: (slug: string, size: string, color: string | undefined, qty: number) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
};
const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWish] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
      setWish(JSON.parse(localStorage.getItem("wish") || "[]"));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wish", JSON.stringify(wishlist));
  }, [cart, wishlist, ready]);

  const value: Store = {
    cart,
    wishlist,
    add: (slug, size, color) =>
      setCart((c) => {
        const f = c.find((i) => i.slug === slug && i.size === size && i.color === color);
        return f
          ? c.map((i) => (i === f ? { ...i, qty: i.qty + 1 } : i))
          : [...c, { slug, size, qty: 1, ...(color ? { color } : {}) }];
      }),
    setQty: (slug, size, color, qty) =>
      setCart((c) =>
        c.flatMap((i) =>
          i.slug === slug && i.size === size && i.color === color
            ? qty > 0
              ? [{ ...i, qty }]
              : []
            : [i],
        ),
      ),
    clear: () => setCart([]),
    toggleWish: (slug) => setWish((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug])),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore outside provider");
  return c;
};
