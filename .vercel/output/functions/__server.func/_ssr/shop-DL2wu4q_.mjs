import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as settingsQuery } from "./settings-B5yBDcvs.mjs";
import { n as productsQuery } from "./products-CnWO9-_N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-DL2wu4q_.js
var $$splitComponentImporter = () => import("./shop-D7wo7HJk.mjs");
var Route = createFileRoute("/shop")({
	staticData: { sitemap: true },
	validateSearch: (s) => ({
		category: typeof s["category"] === "string" ? s["category"] : void 0,
		tag: s["tag"] === "new" || s["tag"] === "best" ? s["tag"] : void 0
	}),
	loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(productsQuery), context.queryClient.ensureQueryData(settingsQuery)]).then(([, settings]) => settings),
	head: ({ loaderData }) => ({ meta: [
		{ title: `Shop — ${loaderData?.branding.name ?? "Store"}` },
		{
			name: "description",
			content: `Browse the full collection from ${loaderData?.branding.name ?? "our store"}.`
		},
		{
			property: "og:title",
			content: `Shop — ${loaderData?.branding.name ?? "Store"}`
		},
		{
			property: "og:description",
			content: `Browse the full collection from ${loaderData?.branding.name ?? "our store"}.`
		},
		{
			property: "og:site_name",
			content: loaderData?.branding.name ?? "Store"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
