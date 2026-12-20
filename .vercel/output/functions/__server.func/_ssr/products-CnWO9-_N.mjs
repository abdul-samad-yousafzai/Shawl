import { t as fetchProducts } from "./store.functions-Ceo7Hbl2.mjs";
import { n as useSuspenseQuery, t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { t as hero_default } from "./hero-F-D-3Ttf.mjs";
var local = {
	p1: "/assets/p1-BuH2vToE.jpg",
	p2: "/assets/p2-C6A7sHJf.jpg",
	p3: "/assets/p3-DemjwKW6.jpg",
	hero: hero_default
};
var resolveImage = (img) => img.startsWith("local:") ? local[img.slice(6)] ?? "" : img;
var productsQuery = queryOptions({
	queryKey: ["products"],
	queryFn: async () => {
		return (await fetchProducts()).map((r) => ({
			id: r.id,
			productCode: r.product_code || null,
			slug: r.slug,
			name: r.name,
			category: r.category,
			price: r.price,
			salePrice: r.sale_price ?? void 0,
			image: resolveImage(r.image),
			tags: r.tags,
			sizes: r.sizes,
			colors: r.colors,
			description: r.description,
			stock: r.stock
		}));
	}
});
var useProducts = () => useSuspenseQuery(productsQuery).data;
var formatPKR = (n) => "Rs. " + n.toLocaleString("en-PK");
var slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
//#endregion
export { useProducts as a, slugify as i, productsQuery as n, resolveImage as r, formatPKR as t };
