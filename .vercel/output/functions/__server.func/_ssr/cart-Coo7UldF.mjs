import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useSettings, r as settingsQuery } from "./settings-B5yBDcvs.mjs";
import { a as useProducts, n as productsQuery, t as formatPKR } from "./products-CnWO9-_N.mjs";
import { c as useStore } from "./site-LCWq8Ezq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-Coo7UldF.js
var import_jsx_runtime = require_jsx_runtime();
var $$splitComponentImporter = () => import("./cart-BH6LAQgn.mjs");
var Route = createFileRoute("/cart")({
	staticData: { sitemap: false },
	loader: async ({ context }) => {
		const [, settings] = await Promise.all([context.queryClient.ensureQueryData(productsQuery), context.queryClient.ensureQueryData(settingsQuery)]);
		return settings;
	},
	head: ({ loaderData }) => {
		const title = `Your Bag — ${loaderData?.branding.name ?? "Store"}`;
		return { meta: [
			{ title },
			{
				name: "robots",
				content: "noindex"
			},
			{
				name: "description",
				content: "Review the items in your shopping bag."
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: "Review your bag."
			},
			{
				property: "og:site_name",
				content: loaderData?.branding.name ?? "Store"
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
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
export { Summary as n, useCartTotals as r, Route as t };
