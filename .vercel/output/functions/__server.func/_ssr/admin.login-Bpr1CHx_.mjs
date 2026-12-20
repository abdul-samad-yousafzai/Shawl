import { i as __toESM } from "../_runtime.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { o as btn } from "./site-LCWq8Ezq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.login-Bpr1CHx_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var field = "w-full border-b border-foreground/40 bg-transparent py-3 text-sm outline-none focus:border-accent";
function AdminLogin() {
	const [mode, setMode] = (0, import_react.useState)("in");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	async function submit(event) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		const email = String(form.get("email") ?? "").trim();
		const password = String(form.get("password") ?? "");
		setBusy(true);
		if (mode === "in") {
			const { error } = await supabase.auth.signInWithPassword({
				email,
				password
			});
			setBusy(false);
			if (error) return void toast.error(error.message);
			navigate({ to: "/admin" });
			return;
		}
		const { data, error } = await supabase.auth.signUp({
			email,
			password,
			options: { emailRedirectTo: `${window.location.origin}/admin` }
		});
		setBusy(false);
		if (error) return void toast.error(error.message);
		if (data.session) navigate({ to: "/admin" });
		else toast.success("Check your email to confirm your account.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-sm px-5 py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow text-muted-foreground",
				children: "Store administration"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-5xl",
				children: mode === "in" ? "Admin sign in" : "Create account"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "mt-8 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "email",
						type: "email",
						required: true,
						maxLength: 255,
						placeholder: "Email",
						className: field
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "password",
						type: "password",
						required: true,
						minLength: 8,
						maxLength: 128,
						placeholder: "Password",
						className: field
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						disabled: busy,
						className: `${btn} w-full`,
						children: busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setMode(mode === "in" ? "up" : "in"),
				className: "mt-6 text-sm underline",
				children: mode === "in" ? "New here? Create an account" : "Already have an account? Sign in"
			})
		]
	});
}
//#endregion
export { AdminLogin as component };
