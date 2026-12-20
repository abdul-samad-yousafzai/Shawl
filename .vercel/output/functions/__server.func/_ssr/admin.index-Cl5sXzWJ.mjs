import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { t as formatPKR } from "./products-CnWO9-_N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.index-Cl5sXzWJ.js
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const { data } = useQuery({
		queryKey: ["admin", "dashboard"],
		queryFn: async () => {
			const [o, p, m] = await Promise.all([
				supabase.from("orders").select("id,order_number,customer_name,total,status,created_at").order("created_at", { ascending: false }),
				supabase.from("products").select("id,stock,active"),
				supabase.from("messages").select("id", {
					count: "exact",
					head: true
				})
			]);
			return {
				orders: o.data ?? [],
				products: p.data ?? [],
				messages: m.count ?? 0
			};
		}
	});
	const orders = data?.orders ?? [];
	const revenue = orders.filter((o) => o.status !== "cancelled" && o.status !== "rejected").reduce((s, o) => s + o.total, 0);
	const stats = [
		["Revenue", formatPKR(revenue)],
		["Orders", orders.length],
		["Pending", orders.filter((o) => o.status === "pending").length],
		["Products", data?.products.length ?? 0],
		["Low stock", data?.products.filter((p) => p.stock <= 3).length ?? 0],
		["Messages", data?.messages ?? 0]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-4xl",
			children: "Dashboard"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid grid-cols-2 gap-4 lg:grid-cols-6",
			children: stats.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-muted-foreground",
					children: k
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-2xl",
					children: v
				})]
			}, k))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10 flex items-end justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl",
				children: "Recent orders"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/admin/orders",
				className: "text-sm underline",
				children: "All orders"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 divide-y border bg-card",
			children: [orders.slice(0, 6).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[1fr_auto_auto] gap-4 p-4 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "truncate",
						children: [
							o.order_number,
							" · ",
							o.customer_name
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "capitalize text-muted-foreground",
						children: o.status
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPKR(o.total) })
				]
			}, o.id)), !orders.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-6 text-sm text-muted-foreground",
				children: "No orders yet."
			})]
		})
	] });
}
//#endregion
export { Dashboard as component };
