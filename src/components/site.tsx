import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { categoryFromHref, useSettings } from "@/lib/settings";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useStore } from "@/lib/store";
import { formatPKR, type Product } from "@/lib/products";

export function Header() {
  const { cart, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const settings = useSettings();
  const categories = new Set(settings.categories.filter((c) => c.enabled).map((c) => c.id));
  const nav = settings.navigation
    .filter((item) => item.enabled)
    .filter((item) => {
      const category = categoryFromHref(item.href);
      return !category || categories.has(category);
    })
    .sort((a, b) => a.position - b.position);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    if (!open) return;

    const body = document.body;
    const root = document.documentElement;
    const scrollY = window.scrollY;
    const previousStyles = {
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyOverflow: body.style.overflow,
      bodyOverscrollBehavior: body.style.overscrollBehavior,
      rootOverflow: root.style.overflow,
      rootOverscrollBehavior: root.style.overscrollBehavior,
    };
    const menuButton = menuButtonRef.current;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";
    root.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOnDesktopResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktopResize);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktopResize);
      body.style.position = previousStyles.bodyPosition;
      body.style.top = previousStyles.bodyTop;
      body.style.left = previousStyles.bodyLeft;
      body.style.right = previousStyles.bodyRight;
      body.style.width = previousStyles.bodyWidth;
      body.style.overflow = previousStyles.bodyOverflow;
      body.style.overscrollBehavior = previousStyles.bodyOverscrollBehavior;
      root.style.overflow = previousStyles.rootOverflow;
      root.style.overscrollBehavior = previousStyles.rootOverscrollBehavior;
      window.scrollTo(0, scrollY);
      menuButton?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
        <div
          role="region"
          aria-label="Store announcement"
          className="overflow-hidden bg-announce py-2 text-announce-foreground"
        >
          <span className="sr-only">{settings.store.announcement}</span>
          <div aria-hidden="true" className="announcement-marquee flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {Array.from({ length: 8 }, (_, item) => (
                  <span
                    key={item}
                    className="flex shrink-0 items-center gap-8 px-5 sm:gap-10 sm:px-7"
                  >
                    <span className="eyebrow whitespace-nowrap text-[0.65rem]">
                      {settings.store.announcement}
                    </span>
                    <span className="h-1 w-1 shrink-0 rotate-45 bg-current/70" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-4">
          <button
            ref={menuButtonRef}
            className="lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/" className="font-display text-2xl tracking-[0.2em] lg:order-first">
            {settings.branding.name}
          </Link>
          <nav className="hidden justify-center gap-7 text-xs uppercase tracking-[0.18em] lg:flex">
            {nav.map((n) => (
              <a key={n.id} href={n.href} className="hover:text-accent">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/shop" aria-label="Search">
              <Search className="h-5 w-5" />
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" className="relative">
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && <Badge n={wishlist.length} />}
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && <Badge n={count} />}
            </Link>
          </div>
        </div>
        <div className="color-line" />
      </header>
      {portalRoot &&
        createPortal(
          <div
            className={`fixed inset-0 z-50 lg:hidden ${
              open ? "visible" : "invisible pointer-events-none"
            }`}
            aria-hidden={!open}
            inert={!open}
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className={`absolute inset-0 bg-foreground/50 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                open ? "opacity-100" : "opacity-0"
              }`}
            />
            <div
              id="mobile-navigation"
              role="dialog"
              aria-modal={open}
              aria-label="Mobile navigation"
              className={`absolute inset-y-0 left-0 h-full w-72 max-w-[85vw] overflow-y-auto overscroll-contain bg-background p-6 text-foreground shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
                open ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow text-muted-foreground">Menu</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-sm p-2 transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav aria-label="Mobile navigation links" className="mt-8 flex flex-col gap-5">
                <Link to="/" onClick={() => setOpen(false)} className="font-display text-2xl">
                  Home
                </Link>
                {nav.map((n) => (
                  <a
                    key={n.id}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl"
                  >
                    {n.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>,
          portalRoot,
        )}
    </>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-accent text-[10px] text-accent-foreground">
      {n}
    </span>
  );
}

export function Footer() {
  const settings = useSettings();
  const categories = settings.categories
    .filter((category) => category.enabled)
    .sort((a, b) => a.position - b.position);
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="color-line" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
        <div>
          <p className="font-display text-3xl tracking-[0.2em]">{settings.branding.name}</p>
          <p className="mt-3 text-sm opacity-70">{settings.branding.tagline}</p>
          <p className="mt-4 text-sm opacity-70">
            {settings.store.email}
            <br />
            {settings.store.phone}
          </p>
        </div>
        <div>
          <p className="eyebrow opacity-60">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((category) => (
              <li key={category.id}>
                <a href={`/shop?category=${encodeURIComponent(category.id)}`}>{category.label}</a>
              </li>
            ))}
            <li>
              <a href="/shop?tag=new">New Arrivals</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow opacity-60">Help</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Shipping</li>
            <li>Returns</li>
            <li>Size Guide</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow opacity-60">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-t border-primary-foreground/15 px-5 py-6 text-center text-xs opacity-70 sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <span>Crafted by Abdul Samad</span>
        <span>A VyntrixNova Company</span>
      </div>
      <p className="px-5 pb-5 text-center text-xs opacity-60">
        © 2026 {settings.branding.name}. Cash on delivery available nationwide.
      </p>
    </footer>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { wishlist, toggleWish } = useStore();
  const liked = wishlist.includes(p.slug);
  return (
    <div className="group">
      <div className="relative overflow-hidden bg-muted">
        <Link to="/product/$slug" params={{ slug: p.slug }}>
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            width={768}
            height={1024}
            className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        {p.salePrice && (
          <span className="absolute left-3 top-3 bg-sale px-2 py-1 text-[10px] uppercase tracking-widest text-primary-foreground">
            Sale
          </span>
        )}
        <button
          onClick={() => toggleWish(p.slug)}
          aria-label="Wishlist"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-background/80"
        >
          <Heart className={`h-4 w-4 ${liked ? "fill-accent text-accent" : ""}`} />
        </button>
      </div>
      <Link to="/product/$slug" params={{ slug: p.slug }} className="mt-3 block">
        <p className="text-sm">{p.name}</p>
        <Price p={p} />
        {p.colors.length > 0 && (
          <p className="mt-1 text-xs text-muted-foreground">Colors: {p.colors.join(" · ")}</p>
        )}
      </Link>
    </div>
  );
}

export function Price({ p }: { p: Product }) {
  return p.salePrice ? (
    <p className="text-sm">
      <span className="text-sale">{formatPKR(p.salePrice)}</span>{" "}
      <span className="text-muted-foreground line-through">{formatPKR(p.price)}</span>
    </p>
  ) : (
    <p className="text-sm text-muted-foreground">{formatPKR(p.price)}</p>
  );
}

export const btn =
  "inline-flex items-center justify-center bg-btn px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-btn-hover disabled:opacity-50";
export const btnOutline =
  "inline-flex items-center justify-center border border-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background";
