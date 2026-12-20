import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useSettings } from "./settings-B5yBDcvs.mjs";
import { a as useProducts } from "./products-CnWO9-_N.mjs";
import { c as useStore, i as ProductCard, o as btn } from "./site-LCWq8Ezq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/wishlist-D6LSeeT1.js
var import_jsx_runtime = require_jsx_runtime();
function Wishlist() {
	const { wishlist } = useStore();
	const products = useProducts();
	const categories = new Set(useSettings().categories.filter((category) => category.enabled).map((category) => category.id));
	const list = products.filter((p) => wishlist.includes(p.slug) && categories.has(p.category));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-5 py-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-5xl",
			children: "Wishlist"
		}), list.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10 grid grid-cols-2 gap-5 md:grid-cols-4",
			children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { p }, p.slug))
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "py-20 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground",
				children: "No saved pieces yet."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				className: `${btn} mt-6`,
				children: "Browse"
			})]
		})]
	});
}
//#endregion
export { Wishlist as component };
