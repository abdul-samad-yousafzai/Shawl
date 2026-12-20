import { i as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useSettings } from "./settings-B5yBDcvs.mjs";
import { a as useProducts } from "./products-CnWO9-_N.mjs";
import { i as ProductCard } from "./site-LCWq8Ezq.mjs";
import { t as Route } from "./shop-DL2wu4q_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-D7wo7HJk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Shop() {
	const { category, tag } = Route.useSearch();
	const products = useProducts();
	const categories = useSettings().categories.filter((item) => item.enabled).sort((a, b) => a.position - b.position);
	const [q, setQ] = (0, import_react.useState)("");
	const [sort, setSort] = (0, import_react.useState)("featured");
	const visibleCategoryIds = new Set(categories.map((item) => item.id));
	let list = products.filter((p) => visibleCategoryIds.has(p.category) && (!category || p.category === category) && (!tag || p.tags.includes(tag)) && p.name.toLowerCase().includes(q.toLowerCase()));
	const price = (p) => p.salePrice ?? p.price;
	if (sort === "low") list = [...list].sort((a, b) => price(a) - price(b));
	if (sort === "high") list = [...list].sort((a, b) => price(b) - price(a));
	const title = tag === "new" ? "New Arrivals" : tag === "best" ? "Best Sellers" : categories.find((item) => item.id === category)?.label ?? "Shop All";
	const chip = (active) => `px-4 py-2 text-xs uppercase tracking-[0.15em] border ${active ? "bg-primary text-primary-foreground border-primary" : "border-border"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-5 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-5xl md:text-6xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: { tag },
						className: chip(!category),
						children: "All"
					}),
					categories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: {
							category: item.id,
							tag
						},
						className: chip(category === item.id),
						children: item.label
					}, item.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: "Search…",
						className: "ml-auto min-w-0 border-b border-foreground bg-transparent px-1 py-2 text-sm outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: sort,
						onChange: (e) => setSort(e.target.value),
						className: "border border-border bg-transparent px-3 py-2 text-xs uppercase tracking-wider",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "featured",
								children: "Featured"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "low",
								children: "Price: Low"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "high",
								children: "Price: High"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-xs text-muted-foreground",
				children: [list.length, " pieces"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4",
				children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { p }, p.slug))
			}),
			list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-20 text-center text-muted-foreground",
				children: "Nothing matches your search."
			})
		]
	});
}
//#endregion
export { Shop as component };
