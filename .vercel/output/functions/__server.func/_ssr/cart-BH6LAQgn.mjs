import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useSettings } from "./settings-B5yBDcvs.mjs";
import { a as useProducts, t as formatPKR } from "./products-CnWO9-_N.mjs";
import { c as useStore, o as btn } from "./site-LCWq8Ezq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-BH6LAQgn.js
var import_jsx_runtime = require_jsx_runtime();
function useCartTotals() {
	const { cart } = useStore();
	const products = useProducts();
	const { store } = useSettings();
	const lines = cart.flatMap((i) => {
		const p = products.find((x) => x.slug === i.slug);
		return p ? [{
			...i,
			p,
			unit: p.salePrice ?? p.price
		}] : [];
	});
	const subtotal = lines.reduce((s, l) => s + l.unit * l.qty, 0);
	const shipping = subtotal === 0 || subtotal >= store.freeShippingOver ? 0 : store.shippingFee;
	return {
		lines,
		subtotal,
		shipping,
		total: subtotal + shipping
	};
}
function Cart() {
	const { setQty } = useStore();
	const { lines, subtotal, shipping, total } = useCartTotals();
	if (!lines.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-32 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-5xl",
			children: "Your bag is empty"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/shop",
			className: `${btn} mt-8`,
			children: "Continue shopping"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[1fr_340px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-5xl",
			children: "Your Bag"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 divide-y divide-border border-y",
			children: lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-4 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: l.p.image,
						alt: l.p.name,
						loading: "lazy",
						className: "h-28 w-20 shrink-0 object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: l.p.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: ["Size ", l.size]
							}),
							l.color && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: ["Color ", l.color]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center gap-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setQty(l.slug, l.size, l.color, l.qty - 1),
										className: "h-7 w-7 border",
										children: "−"
									}),
									l.qty,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setQty(l.slug, l.size, l.color, l.qty + 1),
										className: "h-7 w-7 border",
										children: "+"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setQty(l.slug, l.size, l.color, 0),
										className: "ml-3 text-xs underline text-muted-foreground",
										children: "Remove"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: formatPKR(l.unit * l.qty)
					})
				]
			}, `${l.slug}:${l.size}:${l.color ?? ""}`))
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Summary, {
			subtotal,
			shipping,
			total,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/checkout",
				className: `${btn} mt-6 w-full`,
				children: "Checkout"
			})
		})]
	});
}
function Summary({ subtotal, shipping, total, lines, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "h-fit bg-cream p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "Order summary"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 space-y-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPKR(subtotal) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Shipping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: shipping ? formatPKR(shipping) : "Free" })]
					}),
					lines?.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: line.p.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPKR(line.unit * line.qty) })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								"Size ",
								line.size,
								line.color ? ` · Color ${line.color}` : "",
								" · Qty ",
								line.qty
							]
						})]
					}, `${line.slug}:${line.size}:${line.color ?? ""}`)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between border-t border-foreground/20 pt-3 text-base",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPKR(total) })]
					})
				]
			}),
			children
		]
	});
}
//#endregion
export { Summary, Cart as component, useCartTotals };
