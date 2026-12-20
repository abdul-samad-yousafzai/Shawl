import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.messages-DCrHAPIR.js
var import_jsx_runtime = require_jsx_runtime();
function Messages() {
	const qc = useQueryClient();
	const { data = [] } = useQuery({
		queryKey: ["admin", "messages"],
		queryFn: async () => (await supabase.from("messages").select("*").order("created_at", { ascending: false })).data ?? []
	});
	async function del(id) {
		if (!window.confirm("Delete this customer message?")) return;
		const { error } = await supabase.from("messages").delete().eq("id", id);
		if (error) return void toast.error(`Could not delete message: ${error.message}`);
		toast.success("Message deleted");
		qc.invalidateQueries({ queryKey: ["admin"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "text-4xl",
		children: "Messages"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 space-y-3",
		children: [data.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border bg-card p-4 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: m.name }),
						" ·",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "underline",
							href: `mailto:${m.email}`,
							children: m.email
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => del(m.id),
						className: "text-xs text-destructive",
						children: "Delete"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: new Date(m.created_at).toLocaleString("en-PK")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 whitespace-pre-wrap",
					children: m.message
				})
			]
		}, m.id)), !data.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "No messages yet."
		})]
	})] });
}
//#endregion
export { Messages as component };
