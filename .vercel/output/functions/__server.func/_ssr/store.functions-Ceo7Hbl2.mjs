import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-BwojFZ51.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store.functions-Ceo7Hbl2.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var fetchProducts = createServerFn({ method: "GET" }).handler(createSsrRpc("4071d30f9e6a9d3ebbf045270f3a400b6b57d77f761a5fcd9d4785f7698b0ce2"));
var fetchSettings = createServerFn({ method: "GET" }).handler(createSsrRpc("e0825c42272f4b89a3378f041d995b4046ba11b4fbfbc57afb563493db26bd4f"));
//#endregion
export { fetchSettings as n, fetchProducts as t };
