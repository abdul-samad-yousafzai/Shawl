import { X as notFound, _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as settingsQuery } from "./settings-B5yBDcvs.mjs";
import { n as productsQuery } from "./products-CnWO9-_N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._slug-Cg8o4wZh.js
var $$splitComponentImporter = () => import("./product._slug-CDfXHeDB.mjs");
var $$splitNotFoundComponentImporter = () => import("./product._slug-DN4cZV1k.mjs");
var Route = createFileRoute("/product/$slug")({
	staticData: { sitemap: true },
	loader: async ({ params, context }) => {
		const all = await context.queryClient.ensureQueryData(productsQuery);
		const settings = await context.queryClient.ensureQueryData(settingsQuery);
		const p = all.find((x) => x.slug === params.slug);
		if (!p || !settings.categories.some((category) => category.id === p.category && category.enabled)) throw notFound();
		return {
			p,
			brandName: settings.branding.name
		};
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: "Not found" }, {
			name: "robots",
			content: "noindex"
		}] };
		const p = loaderData.p;
		const brandName = loaderData.brandName;
		const t = `${p.name} — ${brandName}`;
		const ld = {
			"@context": "https://schema.org",
			"@type": "Product",
			name: p.name,
			description: p.description,
			...p.image?.startsWith("http") ? { image: p.image } : {},
			brand: {
				"@type": "Brand",
				name: brandName
			},
			offers: {
				"@type": "Offer",
				priceCurrency: "PKR",
				price: p.salePrice ?? p.price,
				availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
			}
		};
		return {
			meta: [
				{ title: t },
				{
					name: "description",
					content: p.description
				},
				{
					property: "og:title",
					content: t
				},
				{
					property: "og:description",
					content: p.description
				},
				{
					property: "og:type",
					content: "product"
				}
			],
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify(ld)
			}]
		};
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
