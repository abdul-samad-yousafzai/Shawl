import { b as Link, g as Outlet, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { a as useSettings } from "./settings-B5yBDcvs.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { t as Route } from "./admin-C0MEq_Yd.mjs";
import { a as PanelTop, d as LayoutDashboard, l as Mail, n as ShoppingCart, o as Palette, p as CreditCard, s as Package, u as LogOut } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-B_QjT8T9.js
var import_jsx_runtime = require_jsx_runtime();
var links = [
	{
		to: "/admin",
		label: "Dashboard",
		icon: LayoutDashboard,
		exact: true
	},
	{
		to: "/admin/products",
		label: "Products",
		icon: Package
	},
	{
		to: "/admin/orders",
		label: "Orders",
		icon: ShoppingCart
	},
	{
		to: "/admin/messages",
		label: "Messages",
		icon: Mail
	},
	{
		to: "/admin/appearance",
		label: "Appearance",
		icon: Palette
	},
	{
		to: "/admin/storefront",
		label: "Storefront",
		icon: PanelTop
	},
	{
		to: "/admin/payments",
		label: "Payment Settings",
		icon: CreditCard
	}
];
function AdminLayout() {
	const { isAdmin, user } = Route.useRouteContext();
	const settings = useSettings();
	const qc = useQueryClient();
	const navigate = useNavigate();
	async function signOut() {
		await qc.cancelQueries();
		qc.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/admin/login",
			replace: true
		});
	}
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md px-5 py-32 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "No admin access"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: [
					"You're signed in as ",
					user.email,
					", which isn't an admin account."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: signOut,
				className: "mt-6 text-sm underline",
				children: "Sign out"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen md:grid md:grid-cols-[220px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "border-b bg-primary text-primary-foreground md:min-h-screen md:border-b-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "font-display text-2xl tracking-[0.2em]",
						children: settings.branding.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow mt-1 opacity-60",
						children: "Admin"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "color-line" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex gap-1 overflow-x-auto p-3 md:flex-col",
					children: [links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: l.to,
						activeOptions: { exact: "exact" in l },
						activeProps: { className: "bg-primary-foreground/15" },
						className: "flex shrink-0 items-center gap-3 rounded-sm px-3 py-2 text-sm hover:bg-primary-foreground/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(l.icon, { className: "h-4 w-4" }), l.label]
					}, l.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: signOut,
						className: "flex shrink-0 items-center gap-3 px-3 py-2 text-sm opacity-70 hover:opacity-100 md:mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), "Sign out"]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "min-w-0 p-5 md:p-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		})]
	});
}
//#endregion
export { AdminLayout as component };
