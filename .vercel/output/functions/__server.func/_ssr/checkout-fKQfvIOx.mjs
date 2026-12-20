import { i as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useSettings } from "./settings-B5yBDcvs.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { c as useStore, o as btn } from "./site-LCWq8Ezq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Summary, r as useCartTotals } from "./cart-Coo7UldF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-fKQfvIOx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var field = "w-full border-b border-foreground/40 bg-transparent py-3 text-sm outline-none focus:border-accent";
function Checkout() {
	const { clear } = useStore();
	const t = useCartTotals();
	const settings = useSettings();
	const [done, setDone] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [selectedPayment, setSelectedPayment] = (0, import_react.useState)("");
	const availablePayments = [...settings.payments.codEnabled ? ["cod"] : [], ...settings.payments.bankEnabled ? ["bank"] : []];
	const payment = selectedPayment !== "" && availablePayments.includes(selectedPayment) ? selectedPayment : availablePayments[0] ?? "";
	const productCodesReady = t.lines.length > 0 && t.lines.every((line) => line.p.productCode);
	if (done) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-32 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "eyebrow text-muted-foreground",
				children: ["Order #", done]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-5xl",
				children: "Thank you."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted-foreground",
				children: "We'll call you to confirm your order."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				className: `${btn} mt-8`,
				children: "Keep shopping"
			})
		]
	});
	if (!t.lines.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-32 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-4xl",
			children: "Your bag is empty"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/shop",
			className: "mt-6 inline-block underline",
			children: "Shop now"
		})]
	});
	async function submit(e) {
		e.preventDefault();
		const f = new FormData(e.currentTarget);
		const g = (k) => String(f.get(k) ?? "").trim();
		if (!payment) {
			toast.error("No payment method is currently available.");
			return;
		}
		setBusy(true);
		const { data: orderNumber, error } = await supabase.rpc("place_order", {
			_customer_name: g("name"),
			_phone: g("phone"),
			_email: g("email") || null,
			_address: g("address") + (g("postal") ? `, ${g("postal")}` : ""),
			_city: g("city"),
			_payment: payment,
			_items: t.lines.map((l) => ({
				slug: l.slug,
				size: l.size,
				color: l.color || null,
				qty: l.qty
			})),
			_sender_account_name: payment === "bank" ? g("senderAccountName") : null,
			_transaction_number: payment === "bank" ? g("transactionNumber") || null : null,
			_payment_reference: payment === "bank" ? g("paymentReference") || null : null
		});
		setBusy(false);
		if (error || !orderNumber) {
			toast.error(error ? `Couldn't place your order: ${error.message}` : "Couldn't place your order.");
			return;
		}
		clear();
		setDone(orderNumber);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[1fr_340px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-5xl",
					children: "Checkout"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "name",
					required: true,
					maxLength: 100,
					placeholder: "Full name",
					className: field
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "phone",
					required: true,
					type: "tel",
					maxLength: 20,
					placeholder: "Phone (03xx xxxxxxx)",
					className: field
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "email",
					type: "email",
					maxLength: 255,
					placeholder: "Email (optional)",
					className: field
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "address",
					required: true,
					maxLength: 300,
					placeholder: "Address",
					className: field
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "city",
						required: true,
						maxLength: 80,
						placeholder: "City",
						className: field
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "postal",
						maxLength: 10,
						placeholder: "Postal code",
						className: field
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow pt-6",
					children: "Payment"
				}),
				settings.payments.codEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-3 border p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "radio",
						name: "pay",
						value: "cod",
						checked: payment === "cod",
						onChange: () => setSelectedPayment("cod")
					}), "Cash on delivery"]
				}),
				settings.payments.bankEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-3 border p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "radio",
						name: "pay",
						value: "bank",
						checked: payment === "bank",
						onChange: () => setSelectedPayment("bank")
					}), "Online bank transfer"]
				}),
				!availablePayments.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "border border-destructive p-4 text-sm text-destructive",
					children: "Online ordering is temporarily unavailable."
				}),
				t.lines.length > 0 && !productCodesReady && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "border border-destructive p-4 text-sm text-destructive",
					children: "Order placement is temporarily unavailable while the store database is updated. Please try again later."
				}),
				payment === "bank" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 border bg-muted p-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: "Transfer payment to"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							settings.payments.bankName,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Account holder: ",
							settings.payments.accountHolder,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Account number: ",
							settings.payments.accountNumber,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"IBAN: ",
							settings.payments.iban,
							settings.payments.branch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Branch: ",
								settings.payments.branch
							] })
						] }),
						settings.payments.branchCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Branch code: ", settings.payments.branchCode] }),
						settings.payments.instructions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-line",
							children: settings.payments.instructions
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs",
							children: [
								"Sender account name ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-destructive",
									children: "*"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "senderAccountName",
									required: true,
									maxLength: 120,
									className: field,
									placeholder: "Name on the account used to pay"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs",
							children: ["Transaction number (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "transactionNumber",
								maxLength: 100,
								className: field,
								placeholder: "Transaction ID"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs",
							children: ["Payment reference (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "paymentReference",
								maxLength: 100,
								className: field
							})]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Summary, {
			...t,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: busy || !availablePayments.length || !productCodesReady,
				className: `${btn} mt-6 w-full`,
				children: busy ? "Placing…" : "Place order"
			})
		})]
	});
}
//#endregion
export { Checkout as component };
