import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-C0MEq_Yd.js
var $$splitComponentImporter = () => import("./admin-B_QjT8T9.mjs");
var Route = createFileRoute("/_authenticated/admin")({
	staticData: { sitemap: false },
	beforeLoad: async ({ context }) => {
		const { data } = await supabase.rpc("has_role", {
			_user_id: context.user.id,
			_role: "admin"
		});
		return { isAdmin: !!data };
	},
	head: () => ({ meta: [{ title: "Admin" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
