import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useProducts } from "./products-CnWO9-_N.mjs";
import { c as useStore, i as ProductCard, o as btn, r as Price, s as btnOutline } from "./site-LCWq8Ezq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Route } from "./product._slug-Cg8o4wZh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._slug-CDfXHeDB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductPage() {
	const { p } = Route.useLoaderData();
	const { add, toggleWish, wishlist } = useStore();
	const products = useProducts().filter((product) => product.category === p.category);
	const [size, setSize] = (0, import_react.useState)("");
	const [color, setColor] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-5 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-12 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: p.image,
					alt: p.name,
					width: 768,
					height: 1024,
					className: "aspect-[3/4] w-full bg-muted object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:sticky md:top-32 md:self-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-muted-foreground",
							children: p.category
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-5xl",
							children: p.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 text-base",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, { p })
						}),
						p.productCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: ["Product code: ", p.productCode]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 leading-relaxed text-muted-foreground",
							children: p.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mt-8",
							children: "Size"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: p.sizes.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSize(s),
								className: `h-11 min-w-11 border px-3 text-sm ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border"}`,
								children: s
							}, s))
						}),
						p.colors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mt-6",
							children: "Color"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: p.colors.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setColor(option),
								className: `min-h-11 border px-3 text-sm ${color === option ? "border-primary bg-primary text-primary-foreground" : "border-border"}`,
								children: option
							}, option))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-col gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: btn,
								onClick: () => {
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
									add(p.slug, size, color || void 0);
									toast.success("Added to bag");
								},
								children: "Add to bag"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: btnOutline,
								onClick: () => toggleWish(p.slug),
								children: wishlist.includes(p.slug) ? "Saved to wishlist" : "Add to wishlist"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-xs text-muted-foreground",
							children: "Cash on delivery · 7-day exchange · Delivery in 3–5 days"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-24 text-4xl",
				children: "You may also like"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid grid-cols-2 gap-5 md:grid-cols-4",
				children: products.filter((x) => x.slug !== p.slug).slice(0, 4).map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { p: x }, x.slug))
			})
		]
	});
}
//#endregion
export { ProductPage as component };
