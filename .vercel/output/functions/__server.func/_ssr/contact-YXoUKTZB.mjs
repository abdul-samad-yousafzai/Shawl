import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useSettings } from "./settings-B5yBDcvs.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { o as btn } from "./site-LCWq8Ezq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-YXoUKTZB.js
var import_jsx_runtime = require_jsx_runtime();
var field = "w-full border-b border-foreground/40 bg-transparent py-3 text-sm outline-none focus:border-accent";
function Contact() {
	const { store } = useSettings();
	async function submit(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const f = new FormData(form);
		const { error } = await supabase.from("messages").insert({
			name: String(f.get("name")),
			email: String(f.get("email")),
			message: String(f.get("message"))
		});
		if (error) return void toast.error("Couldn't send. Please try again.");
		form.reset();
		toast.success("Message sent — we'll be in touch.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-5xl gap-12 px-5 py-14 md:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-5xl",
				children: "Contact"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: "Questions about sizing, orders or exchanges? We reply within a day."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 space-y-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: store.email }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: store.phone }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: store.hours })
				]
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-4",
			onSubmit: submit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "name",
					required: true,
					maxLength: 100,
					placeholder: "Name",
					className: field
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "email",
					required: true,
					type: "email",
					maxLength: 255,
					placeholder: "Email",
					className: field
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "message",
					required: true,
					maxLength: 2e3,
					placeholder: "Message",
					rows: 5,
					className: field
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: btn,
					children: "Send"
				})
			]
		})]
	});
}
//#endregion
export { Contact as component };
