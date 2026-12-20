import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { a as useSettings, r as settingsQuery } from "./settings-B5yBDcvs.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { o as btn } from "./site-LCWq8Ezq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/@radix-ui/react-switch+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.payments-vSuTvJ5G.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var input = "mt-1 w-full border bg-background px-3 py-2 text-sm";
function PaymentSettings() {
	const current = useSettings();
	const queryClient = useQueryClient();
	const [settings, setSettings] = (0, import_react.useState)(current);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setSettings(current), [current]);
	function updatePayments(patch) {
		setSettings((state) => ({
			...state,
			payments: {
				...state.payments,
				...patch
			}
		}));
	}
	async function save() {
		const payments = settings.payments;
		if (payments.bankName.length > 100 || payments.accountHolder.length > 120 || payments.accountNumber.length > 64 || payments.iban.length > 64 || payments.branch.length > 150 || payments.branchCode.length > 32 || payments.instructions.length > 2e3) {
			toast.error("Payment details exceed their allowed lengths.");
			return;
		}
		if (payments.bankEnabled && (!payments.bankName.trim() || !payments.accountHolder.trim() || !payments.accountNumber.trim() || !payments.iban.trim())) {
			toast.error("Enter the bank name, account holder, account number, and IBAN before enabling bank payment.");
			return;
		}
		setBusy(true);
		const { error } = await supabase.from("site_settings").upsert({
			id: 1,
			data: settings,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).select("id").single();
		setBusy(false);
		if (error) {
			toast.error(`Could not save payment settings: ${error.message}`);
			return;
		}
		queryClient.setQueryData(settingsQuery.queryKey, settings);
		toast.success("Payment settings saved");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Payment Settings"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "Configure checkout payment methods and the bank details shown to customers."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Cash on delivery"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex items-center gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						"aria-label": "Enable Cash on Delivery",
						checked: settings.payments.codEnabled,
						onCheckedChange: (codEnabled) => updatePayments({ codEnabled })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enable Cash on Delivery" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: "Online bank payment"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							"aria-label": "Enable online bank payment",
							checked: settings.payments.bankEnabled,
							onCheckedChange: (bankEnabled) => updatePayments({ bankEnabled })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enable online bank payment" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs",
								children: ["Bank name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									maxLength: 100,
									value: settings.payments.bankName,
									onChange: (event) => updatePayments({ bankName: event.target.value })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs",
								children: ["Account holder name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									maxLength: 120,
									value: settings.payments.accountHolder,
									onChange: (event) => updatePayments({ accountHolder: event.target.value })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs",
								children: ["Account number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									maxLength: 64,
									value: settings.payments.accountNumber,
									onChange: (event) => updatePayments({ accountNumber: event.target.value })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs",
								children: ["IBAN", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									maxLength: 64,
									value: settings.payments.iban,
									onChange: (event) => updatePayments({ iban: event.target.value })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs",
								children: ["Branch name (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									maxLength: 150,
									value: settings.payments.branch,
									onChange: (event) => updatePayments({ branch: event.target.value })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs",
								children: ["Branch code (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									maxLength: 32,
									value: settings.payments.branchCode,
									onChange: (event) => updatePayments({ branchCode: event.target.value })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs sm:col-span-2",
								children: ["Payment instructions (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: input,
									rows: 4,
									maxLength: 2e3,
									value: settings.payments.instructions,
									onChange: (event) => updatePayments({ instructions: event.target.value })
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							if (!window.confirm("Clear bank details and disable online bank payment?")) return;
							updatePayments({
								bankEnabled: false,
								bankName: "",
								accountHolder: "",
								accountNumber: "",
								iban: "",
								branch: "",
								branchCode: "",
								instructions: ""
							});
						},
						className: "mt-5 text-xs text-destructive underline",
						children: "Clear bank details"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => void save(),
				disabled: busy,
				className: `${btn} mt-6`,
				children: busy ? "Saving…" : "Save payment settings"
			})
		]
	});
}
//#endregion
export { PaymentSettings as component };
