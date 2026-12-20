//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-BwojFZ51.js
var manifest = {
	"4071d30f9e6a9d3ebbf045270f3a400b6b57d77f761a5fcd9d4785f7698b0ce2": {
		functionName: "fetchProducts_createServerFn_handler",
		importer: () => import("./_ssr/store.functions-Bnoqb91X.mjs")
	},
	"e0825c42272f4b89a3378f041d995b4046ba11b4fbfbc57afb563493db26bd4f": {
		functionName: "fetchSettings_createServerFn_handler",
		importer: () => import("./_ssr/store.functions-Bnoqb91X.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
