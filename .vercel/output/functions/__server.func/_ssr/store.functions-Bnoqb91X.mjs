import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store.functions-Bnoqb91X.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var missingProductCodeWarningLogged = false;
function publicClient() {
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
	const url = {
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
	}["VITE_SUPABASE_URL"] || process.env["SUPABASE_URL"];
	return createClient(url, key, {
		auth: {
			persistSession: false,
			autoRefreshToken: false
		},
		global: { fetch: (input, init) => {
			const h = new Headers(init?.headers);
			if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
			h.set("apikey", key);
			return fetch(input, {
				...init,
				headers: h
			});
		} }
	});
}
var fetchProducts_createServerFn_handler = createServerRpc({
	id: "4071d30f9e6a9d3ebbf045270f3a400b6b57d77f761a5fcd9d4785f7698b0ce2",
	name: "fetchProducts",
	filename: "src/lib/store.functions.ts"
}, (opts) => fetchProducts.__executeServer(opts));
var fetchProducts = createServerFn({ method: "GET" }).handler(fetchProducts_createServerFn_handler, async () => {
	const client = publicClient();
	const { data, error } = await client.from("products").select("id,slug,name,product_code,category,price,sale_price,image,tags,sizes,colors,description,stock").eq("active", true).order("created_at", { ascending: true });
	if (!error) return data;
	if (error.code !== "42703" || !error.message.includes("products.product_code")) throw error;
	if (!missingProductCodeWarningLogged) {
		missingProductCodeWarningLogged = true;
		console.error("[Storefront] The database is missing products.product_code. Apply the pending Supabase migrations to enable SKUs and order placement.");
	}
	const legacy = await client.from("products").select("id,slug,name,category,price,sale_price,image,tags,sizes,description,stock").eq("active", true).order("created_at", { ascending: true });
	if (legacy.error) throw legacy.error;
	return legacy.data.map((product) => ({
		...product,
		product_code: "",
		colors: []
	}));
});
var fetchSettings_createServerFn_handler = createServerRpc({
	id: "e0825c42272f4b89a3378f041d995b4046ba11b4fbfbc57afb563493db26bd4f",
	name: "fetchSettings",
	filename: "src/lib/store.functions.ts"
}, (opts) => fetchSettings.__executeServer(opts));
var fetchSettings = createServerFn({ method: "GET" }).handler(fetchSettings_createServerFn_handler, async () => {
	const { data, error } = await publicClient().from("site_settings").select("data").eq("id", 1).maybeSingle();
	if (error) throw error;
	return JSON.stringify(data?.data ?? {});
});
//#endregion
export { fetchProducts_createServerFn_handler, fetchSettings_createServerFn_handler };
