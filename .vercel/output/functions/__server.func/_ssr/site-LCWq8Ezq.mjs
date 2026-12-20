import { i as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useSettings, t as categoryFromHref } from "./settings-B5yBDcvs.mjs";
import { c as Menu, f as Heart, i as Search, r as ShoppingBag, t as X } from "../_libs/lucide-react.mjs";
import { t as formatPKR } from "./products-CnWO9-_N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-LCWq8Ezq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Ctx = (0, import_react.createContext)(null);
function StoreProvider({ children }) {
	const [cart, setCart] = (0, import_react.useState)([]);
	const [wishlist, setWish] = (0, import_react.useState)([]);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
			setWish(JSON.parse(localStorage.getItem("wish") || "[]"));
		} catch {}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem("cart", JSON.stringify(cart));
		localStorage.setItem("wish", JSON.stringify(wishlist));
	}, [
		cart,
		wishlist,
		ready
	]);
	const value = {
		cart,
		wishlist,
		add: (slug, size, color) => setCart((c) => {
			const f = c.find((i) => i.slug === slug && i.size === size && i.color === color);
			return f ? c.map((i) => i === f ? {
				...i,
				qty: i.qty + 1
			} : i) : [...c, {
				slug,
				size,
				qty: 1,
				...color ? { color } : {}
			}];
		}),
		setQty: (slug, size, color, qty) => setCart((c) => c.flatMap((i) => i.slug === slug && i.size === size && i.color === color ? qty > 0 ? [{
			...i,
			qty
		}] : [] : [i])),
		clear: () => setCart([]),
		toggleWish: (slug) => setWish((w) => w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug])
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value,
		children
	});
}
var useStore = () => {
	const c = (0, import_react.useContext)(Ctx);
	if (!c) throw new Error("useStore outside provider");
	return c;
};
function Header() {
	const { cart, wishlist } = useStore();
	const [open, setOpen] = (0, import_react.useState)(false);
	const count = cart.reduce((s, i) => s + i.qty, 0);
	const settings = useSettings();
	const categories = new Set(settings.categories.filter((c) => c.enabled).map((c) => c.id));
	const nav = settings.navigation.filter((item) => item.enabled).filter((item) => {
		const category = categoryFromHref(item.href);
		return !category || categories.has(category);
	}).sort((a, b) => a.position - b.position);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 bg-background/95 backdrop-blur",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-announce py-2 text-center text-announce-foreground eyebrow",
				children: settings.store.announcement
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "lg:hidden",
						onClick: () => setOpen(true),
						"aria-label": "Open menu",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "font-display text-2xl tracking-[0.2em] lg:order-first",
						children: settings.branding.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "hidden justify-center gap-7 text-xs uppercase tracking-[0.18em] lg:flex",
						children: nav.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: n.href,
							className: "hover:text-accent",
							children: n.label
						}, n.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop",
								"aria-label": "Search",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/wishlist",
								"aria-label": "Wishlist",
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-5 w-5" }), wishlist.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { n: wishlist.length })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/cart",
								"aria-label": "Cart",
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5" }), count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { n: count })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "color-line" }),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-foreground/40 lg:hidden",
				onClick: () => setOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-full w-72 bg-background p-6 animate-in slide-in-from-left",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setOpen(false),
						"aria-label": "Close menu",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							onClick: () => setOpen(false),
							className: "font-display text-2xl",
							children: "Home"
						}), nav.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: n.href,
							onClick: () => setOpen(false),
							className: "font-display text-2xl",
							children: n.label
						}, n.id))]
					})]
				})
			})
		]
	});
}
function Badge({ n }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-accent text-[10px] text-accent-foreground",
		children: n
	});
}
function Footer() {
	const settings = useSettings();
	const categories = settings.categories.filter((category) => category.enabled).sort((a, b) => a.position - b.position);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-24 bg-primary text-primary-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "color-line" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl tracking-[0.2em]",
							children: settings.branding.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm opacity-70",
							children: settings.branding.tagline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm opacity-70",
							children: [
								settings.store.email,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								settings.store.phone
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow opacity-60",
						children: "Shop"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm",
						children: [categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `/shop?category=${encodeURIComponent(category.id)}`,
							children: category.label
						}) }, category.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/shop?tag=new",
							children: "New Arrivals"
						}) })]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow opacity-60",
						children: "Help"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Shipping" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Returns" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Size Guide" })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow opacity-60",
						children: "Company"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/about",
							children: "About"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/contact",
							children: "Contact"
						}) })]
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 border-t border-primary-foreground/15 px-5 py-6 text-center text-xs opacity-70 sm:flex-row sm:items-center sm:justify-between sm:text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Crafted by Abdul Samad" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "A VyntrixNova Company" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "px-5 pb-5 text-center text-xs opacity-60",
				children: [
					"© 2026 ",
					settings.branding.name,
					". Cash on delivery available nationwide."
				]
			})
		]
	});
}
function ProductCard({ p }) {
	const { wishlist, toggleWish } = useStore();
	const liked = wishlist.includes(p.slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden bg-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/product/$slug",
					params: { slug: p.slug },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: p.image,
						alt: p.name,
						loading: "lazy",
						width: 768,
						height: 1024,
						className: "aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
					})
				}),
				p.salePrice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-3 top-3 bg-sale px-2 py-1 text-[10px] uppercase tracking-widest text-primary-foreground",
					children: "Sale"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => toggleWish(p.slug),
					"aria-label": "Wishlist",
					className: "absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-background/80",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-4 w-4 ${liked ? "fill-accent text-accent" : ""}` })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/product/$slug",
			params: { slug: p.slug },
			className: "mt-3 block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: p.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, { p }),
				p.colors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: ["Colors: ", p.colors.join(" · ")]
				})
			]
		})]
	});
}
function Price({ p }) {
	return p.salePrice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sale",
				children: formatPKR(p.salePrice)
			}),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted-foreground line-through",
				children: formatPKR(p.price)
			})
		]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: formatPKR(p.price)
	});
}
var btn = "inline-flex items-center justify-center bg-btn px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-btn-hover disabled:opacity-50";
var btnOutline = "inline-flex items-center justify-center border border-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background";
//#endregion
export { StoreProvider as a, useStore as c, ProductCard as i, Header as n, btn as o, Price as r, btnOutline as s, Footer as t };
