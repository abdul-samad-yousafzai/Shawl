import { i as __toESM } from "../_runtime.mjs";
import { S as useRouter, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, q as redirect, v as createFileRoute, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as getStartContext } from "./createServerFn-DDDJMFWM.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { i as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { a as useSettings, i as themeCss, r as settingsQuery } from "./settings-B5yBDcvs.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { t as Route$18 } from "./admin-C0MEq_Yd.mjs";
import { n as productsQuery } from "./products-CnWO9-_N.mjs";
import { a as StoreProvider, n as Header, t as Footer } from "./site-LCWq8Ezq.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$19 } from "./cart-Coo7UldF.mjs";
import { t as Route$20 } from "./product._slug-Cg8o4wZh.mjs";
import { t as Route$21 } from "./shop-DL2wu4q_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DYEvU2-A.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var getRouterInstance = () => getStartContext().getRouter();
var styles_default = "/assets/styles-Bv3UrbCp.css";
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$17 = createRootRouteWithContext()({
	staticData: { sitemap: false },
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Store — Modern western wear from Pakistan." },
			{
				name: "description",
				content: "Modern western wear from Pakistan."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:site_name",
				content: "Store"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Manrope:wght@300;400;500;600&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	loader: ({ context }) => context.queryClient.ensureQueryData(settingsQuery),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$17.useRouteContext();
	const initialSettings = Route$17.useLoaderData();
	if (queryClient.getQueryData(settingsQuery.queryKey) === void 0) queryClient.setQueryData(settingsQuery.queryKey, initialSettings);
	const router = useRouter();
	const isAdmin = useRouterState({ select: (s) => s.location.pathname.startsWith("/admin") });
	(0, import_react.useEffect)(() => {
		const { data } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => data.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeStyle, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StoreProvider, { children: [
			!isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			!isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { position: "bottom-center" })
		] })]
	});
}
function ThemeStyle() {
	const s = useSettings();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: themeCss(s) });
}
var $$splitComponentImporter$13 = () => import("./routes-DScokZ0T.mjs");
var Route$16 = createFileRoute("/")({
	staticData: { sitemap: true },
	loader: async ({ context }) => {
		const [, settings] = await Promise.all([context.queryClient.ensureQueryData(productsQuery), context.queryClient.ensureQueryData(settingsQuery)]);
		return settings;
	},
	head: ({ loaderData }) => ({ meta: [
		{ title: `${loaderData?.branding.name ?? "CLOTHING"} — ${loaderData?.branding.tagline ?? "Modern western wear from Pakistan."}` },
		{
			name: "description",
			content: loaderData?.branding.tagline ?? "Modern western wear from Pakistan."
		},
		{
			property: "og:title",
			content: loaderData?.branding.name ?? "CLOTHING"
		},
		{
			property: "og:description",
			content: loaderData?.branding.tagline ?? "Modern western wear from Pakistan."
		},
		{
			property: "og:site_name",
			content: loaderData?.branding.name ?? "CLOTHING"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./route-Di7iQBCH.mjs");
var Route$15 = createFileRoute("/_authenticated")({
	staticData: { sitemap: "exclude-subtree" },
	ssr: false,
	beforeLoad: async () => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) throw redirect({ to: "/admin/login" });
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./about-DsZ6DeLA.mjs");
var Route$14 = createFileRoute("/about")({
	staticData: { sitemap: true },
	loader: ({ context }) => context.queryClient.ensureQueryData(settingsQuery),
	head: ({ loaderData }) => {
		const title = `About — ${loaderData?.branding.name ?? "Store"}`;
		return { meta: [
			{ title },
			{
				name: "description",
				content: loaderData?.about.heading ?? "Our story."
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: loaderData?.about.heading ?? "Our story."
			},
			{
				property: "og:site_name",
				content: loaderData?.branding.name ?? "Store"
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var Route$13 = createFileRoute("/auth")({
	staticData: { sitemap: false },
	beforeLoad: () => {
		throw redirect({ to: "/admin/login" });
	}
});
var $$splitComponentImporter$10 = () => import("./checkout-fKQfvIOx.mjs");
var Route$12 = createFileRoute("/checkout")({
	staticData: { sitemap: false },
	loader: async ({ context }) => {
		const [, settings] = await Promise.all([context.queryClient.ensureQueryData(productsQuery), context.queryClient.ensureQueryData(settingsQuery)]);
		return settings;
	},
	head: ({ loaderData }) => {
		const title = `Checkout — ${loaderData?.branding.name ?? "Store"}`;
		return { meta: [
			{ title },
			{
				name: "robots",
				content: "noindex"
			},
			{
				name: "description",
				content: "Complete your order using an available payment method."
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: "Complete your order."
			},
			{
				property: "og:site_name",
				content: loaderData?.branding.name ?? "Store"
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./contact-YXoUKTZB.mjs");
var Route$11 = createFileRoute("/contact")({
	staticData: { sitemap: true },
	loader: ({ context }) => context.queryClient.ensureQueryData(settingsQuery),
	head: ({ loaderData }) => {
		const title = `Contact — ${loaderData?.branding.name ?? "Store"}`;
		return { meta: [
			{ title },
			{
				name: "description",
				content: `Contact the ${loaderData?.branding.name ?? "store"} team.`
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: "Get in touch."
			},
			{
				property: "og:site_name",
				content: loaderData?.branding.name ?? "Store"
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var Route$10 = createFileRoute("/robots.txt")({
	staticData: { sitemap: false },
	server: { handlers: { GET: () => {
		const siteUrl = process.env["SITE_URL"]?.replace(/\/+$/, "");
		const rules = [
			"User-agent: Googlebot",
			"Allow: /",
			"",
			"User-agent: Bingbot",
			"Allow: /",
			"",
			"User-agent: Twitterbot",
			"Allow: /",
			"",
			"User-agent: facebookexternalhit",
			"Allow: /",
			"",
			"User-agent: *",
			"Allow: /"
		];
		if (siteUrl) rules.push("", `Sitemap: ${siteUrl}/sitemap.xml`);
		return new Response(`${rules.join("\n")}\n`, { headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600"
		} });
	} } }
});
function isSitemapRouteIncluded(route) {
	if (!route || route.isRoot || route.options.staticData?.sitemap !== true) return false;
	for (let ancestor = route.parentRoute; ancestor; ancestor = ancestor.parentRoute) if (ancestor.options.staticData?.sitemap === "exclude-subtree") return false;
	return true;
}
function sitemapStaticPaths(router) {
	const paths = /* @__PURE__ */ new Set();
	for (const route of Object.values(router.routesById)) {
		if (!isSitemapRouteIncluded(route) || /[$*]/.test(route.fullPath)) continue;
		const path = sitemapPathForLocation(router, router.buildLocation({ to: route.fullPath }), route.id);
		if (path !== void 0) paths.add(path);
	}
	return [...paths].sort();
}
function sitemapPathForLocation(router, location, routeId) {
	if (!isSafeSitemapPath(location.pathname) || !isSafeSitemapPath(location.publicHref)) return void 0;
	const result = router.getMatchedRoutes(location.pathname);
	const [params, foundRoute] = Array.isArray(result) ? [result[1], result[2]] : [result.routeParams, result.parseError ? void 0 : result.foundRoute];
	return params["**"] === void 0 && foundRoute?.id === routeId && isSitemapRouteIncluded(foundRoute) ? location.publicHref : void 0;
}
function isSafeSitemapPath(pathname) {
	if (!pathname.startsWith("/") || pathname.startsWith("//") || /[?#\\]/.test(pathname)) return false;
	try {
		return decodeURI(new URL(pathname, "https://sitemap.invalid").pathname) === decodeURI(pathname);
	} catch {
		return false;
	}
}
function sitemapXML(baseURL, entries) {
	const origin = new URL(baseURL);
	if (!/^https?:$/.test(origin.protocol) || origin.username || origin.password || origin.pathname !== "/" || origin.search || origin.hash) throw new Error("The sitemap base URL must be the public site origin");
	const escape = (value) => value.replace(/[&<>"']/g, (character) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&apos;"
	})[character]);
	const seen = /* @__PURE__ */ new Set();
	const urls = [];
	for (const entry of entries) {
		if (!isSafeSitemapPath(entry.path)) throw new Error("Invalid sitemap path");
		const url = new URL(entry.path, origin);
		if (seen.has(url.href)) continue;
		seen.add(url.href);
		urls.push(`<url><loc>${escape(url.href)}</loc>${entry.lastmod ? `<lastmod>${escape(entry.lastmod)}</lastmod>` : ""}</url>`);
	}
	return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
}
var BASE_URL = process.env["SITE_URL"]?.replace(/\/$/, "");
var Route$9 = createFileRoute("/sitemap.xml")({
	staticData: { sitemap: false },
	server: { handlers: { GET: async () => {
		if (!BASE_URL) return new Response("Sitemap domain not configured", {
			status: 503,
			headers: { "Cache-Control": "no-store" }
		});
		const router = await getRouterInstance();
		const entries = sitemapStaticPaths(router).map((path) => ({ path }));
		const routeId = "/product/$slug";
		if (isSitemapRouteIncluded(router.routesById[routeId])) {
			const { createClient } = await import("../_libs/supabase__supabase-js.mjs").then((n) => n.n);
			const key = {
				"BASE_URL": "/",
				"DEV": false,
				"MODE": "production",
				"PROD": true,
				"SSR": true,
				"TSS_DEV_SERVER": "false",
				"TSS_DEV_SSR_STYLES_BASEPATH": "/",
				"TSS_DEV_SSR_STYLES_ENABLED": "true",
				"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
				"TSS_INLINE_CSS_ENABLED": "false",
				"TSS_ROUTER_BASEPATH": "",
				"TSS_SERVER_FN_BASE": "/_serverFn/",
				"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_KVzszjsa63wa_OuhxUZkjg_fnySu0mZ",
				"VITE_SUPABASE_URL": "https://xggyinltlxgqajumbgwj.supabase.co"
			}["VITE_SUPABASE_PUBLISHABLE_KEY"] || process.env["SUPABASE_PUBLISHABLE_KEY"];
			const supabase = createClient({
				"BASE_URL": "/",
				"DEV": false,
				"MODE": "production",
				"PROD": true,
				"SSR": true,
				"TSS_DEV_SERVER": "false",
				"TSS_DEV_SSR_STYLES_BASEPATH": "/",
				"TSS_DEV_SSR_STYLES_ENABLED": "true",
				"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
				"TSS_INLINE_CSS_ENABLED": "false",
				"TSS_ROUTER_BASEPATH": "",
				"TSS_SERVER_FN_BASE": "/_serverFn/",
				"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_KVzszjsa63wa_OuhxUZkjg_fnySu0mZ",
				"VITE_SUPABASE_URL": "https://xggyinltlxgqajumbgwj.supabase.co"
			}["VITE_SUPABASE_URL"] || process.env["SUPABASE_URL"], key, {
				auth: {
					persistSession: false,
					autoRefreshToken: false
				},
				global: { fetch: (input, init) => {
					const headers = new Headers(init?.headers);
					if (key.startsWith("sb_") && headers.get("Authorization") === "Bearer " + key) headers.delete("Authorization");
					headers.set("apikey", key);
					return fetch(input, {
						...init,
						headers
					});
				} }
			});
			const pageSize = 1e3;
			for (let offset = 0;;) {
				const { data, error } = await supabase.from("products").select("slug").eq("active", true).order("id").range(offset, offset + pageSize - 1);
				if (error) throw error;
				if (data.length === 0) break;
				for (const row of data) {
					const path = sitemapPathForLocation(router, router.buildLocation({
						to: "/product/$slug",
						params: { slug: row.slug },
						search: () => ({}),
						hash: ""
					}), routeId);
					if (path) entries.push({ path });
				}
				offset += data.length;
			}
		}
		if (entries.length === 0) return new Response("No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting \"exclude-subtree\" on the root excludes the entire site.", {
			status: 404,
			headers: { "Cache-Control": "no-store" }
		});
		return new Response(sitemapXML(BASE_URL, entries), { headers: {
			"Content-Type": "application/xml",
			"Cache-Control": "public, max-age=3600"
		} });
	} } }
});
var $$splitComponentImporter$8 = () => import("./wishlist-D6LSeeT1.mjs");
var Route$8 = createFileRoute("/wishlist")({
	staticData: { sitemap: false },
	loader: async ({ context }) => {
		const [, settings] = await Promise.all([context.queryClient.ensureQueryData(productsQuery), context.queryClient.ensureQueryData(settingsQuery)]);
		return settings;
	},
	head: ({ loaderData }) => {
		const title = `Wishlist — ${loaderData?.branding.name ?? "Store"}`;
		return { meta: [
			{ title },
			{
				name: "robots",
				content: "noindex"
			},
			{
				name: "description",
				content: "Pieces you've saved for later."
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: "Your saved pieces."
			},
			{
				property: "og:site_name",
				content: loaderData?.branding.name ?? "Store"
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./admin.login-Bpr1CHx_.mjs");
var Route$7 = createFileRoute("/admin/login")({
	staticData: { sitemap: false },
	head: () => ({ meta: [{ title: "Admin sign in" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./admin.index-Cl5sXzWJ.mjs");
var Route$6 = createFileRoute("/_authenticated/admin/")({
	staticData: { sitemap: false },
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./admin.appearance-D_uSyLji.mjs");
var Route$5 = createFileRoute("/_authenticated/admin/appearance")({
	staticData: { sitemap: false },
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./admin.messages-DCrHAPIR.mjs");
var Route$4 = createFileRoute("/_authenticated/admin/messages")({
	staticData: { sitemap: false },
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./admin.orders-CM0tGO7R.mjs");
var Route$3 = createFileRoute("/_authenticated/admin/orders")({
	staticData: { sitemap: false },
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./admin.payments-vSuTvJ5G.mjs");
var Route$2 = createFileRoute("/_authenticated/admin/payments")({
	staticData: { sitemap: false },
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./admin.products-DbfAX2uT.mjs");
var Route$1 = createFileRoute("/_authenticated/admin/products")({
	staticData: { sitemap: false },
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./admin.storefront-BwjycjaY.mjs");
var Route = createFileRoute("/_authenticated/admin/storefront")({
	staticData: { sitemap: false },
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$16.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$17
});
var AuthenticatedRouteRoute = Route$15.update({
	id: "/_authenticated",
	getParentRoute: () => Route$17
});
var AboutRoute = Route$14.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$17
});
var AuthRoute = Route$13.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$17
});
var CartRoute = Route$19.update({
	id: "/cart",
	path: "/cart",
	getParentRoute: () => Route$17
});
var CheckoutRoute = Route$12.update({
	id: "/checkout",
	path: "/checkout",
	getParentRoute: () => Route$17
});
var ContactRoute = Route$11.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$17
});
var RobotsDottxtRoute = Route$10.update({
	id: "/robots.txt",
	path: "/robots.txt",
	getParentRoute: () => Route$17
});
var ShopRoute = Route$21.update({
	id: "/shop",
	path: "/shop",
	getParentRoute: () => Route$17
});
var SitemapDotxmlRoute = Route$9.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$17
});
var WishlistRoute = Route$8.update({
	id: "/wishlist",
	path: "/wishlist",
	getParentRoute: () => Route$17
});
var AuthenticatedAdminRoute = Route$18.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AdminLoginRoute = Route$7.update({
	id: "/admin/login",
	path: "/admin/login",
	getParentRoute: () => Route$17
});
var ProductSlugRoute = Route$20.update({
	id: "/product/$slug",
	path: "/product/$slug",
	getParentRoute: () => Route$17
});
var AuthenticatedAdminIndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedAdminRoute
});
var AuthenticatedAdminRouteChildren = {
	AuthenticatedAdminAppearanceRoute: Route$5.update({
		id: "/appearance",
		path: "/appearance",
		getParentRoute: () => AuthenticatedAdminRoute
	}),
	AuthenticatedAdminMessagesRoute: Route$4.update({
		id: "/messages",
		path: "/messages",
		getParentRoute: () => AuthenticatedAdminRoute
	}),
	AuthenticatedAdminOrdersRoute: Route$3.update({
		id: "/orders",
		path: "/orders",
		getParentRoute: () => AuthenticatedAdminRoute
	}),
	AuthenticatedAdminPaymentsRoute: Route$2.update({
		id: "/payments",
		path: "/payments",
		getParentRoute: () => AuthenticatedAdminRoute
	}),
	AuthenticatedAdminProductsRoute: Route$1.update({
		id: "/products",
		path: "/products",
		getParentRoute: () => AuthenticatedAdminRoute
	}),
	AuthenticatedAdminStorefrontRoute: Route.update({
		id: "/storefront",
		path: "/storefront",
		getParentRoute: () => AuthenticatedAdminRoute
	}),
	AuthenticatedAdminIndexRoute
};
var AuthenticatedRouteRouteChildren = { AuthenticatedAdminRoute: AuthenticatedAdminRoute._addFileChildren(AuthenticatedAdminRouteChildren) };
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AboutRoute,
	AuthRoute,
	CartRoute,
	CheckoutRoute,
	ContactRoute,
	RobotsDottxtRoute,
	ShopRoute,
	SitemapDotxmlRoute,
	WishlistRoute,
	AdminLoginRoute,
	ProductSlugRoute
};
var routeTree = Route$17._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
