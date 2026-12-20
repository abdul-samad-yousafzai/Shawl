import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { r as resolveImage, t as formatPKR } from "./products-CnWO9-_N.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.orders-CM0tGO7R.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var orderStatuses = [
	"pending",
	"confirmed",
	"processing",
	"shipped",
	"delivered",
	"cancelled",
	"rejected"
];
var paymentStatuses = [
	"pending_verification",
	"verified",
	"rejected"
];
var input = "border bg-background px-3 py-2 text-sm";
function paymentStatusLabel(status) {
	if (!status) return "Not applicable";
	return status.split("_").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
function Orders() {
	const qc = useQueryClient();
	const [search, setSearch] = (0, import_react.useState)("");
	const [orderStatus, setOrderStatus] = (0, import_react.useState)("all");
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("all");
	const [paymentStatus, setPaymentStatus] = (0, import_react.useState)("all");
	const [open, setOpen] = (0, import_react.useState)(null);
	const { data = [], error } = useQuery({
		queryKey: ["admin", "orders"],
		queryFn: async () => {
			const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
			if (error) throw error;
			return data;
		}
	});
	async function updateOrderStatus(id, status) {
		const { error } = await supabase.from("orders").update({ status }).eq("id", id);
		if (error) return void toast.error(`Could not update order: ${error.message}`);
		toast.success(status === "rejected" ? "Order rejected" : "Order status updated");
		await qc.invalidateQueries({ queryKey: ["admin", "orders"] });
	}
	async function setPaymentVerification(id, status) {
		const { error } = await supabase.from("orders").update({ payment_status: status }).eq("id", id);
		if (error) return void toast.error(`Could not update payment status: ${error.message}`);
		toast.success(`Payment marked ${paymentStatusLabel(status)}`);
		await qc.invalidateQueries({ queryKey: ["admin", "orders"] });
	}
	const normalizedSearch = search.trim().toLowerCase();
	const list = data.filter((order) => {
		const items = order.items ?? [];
		return (!normalizedSearch || order.order_number.toLowerCase().includes(normalizedSearch) || order.customer_name.toLowerCase().includes(normalizedSearch) || order.phone.toLowerCase().includes(normalizedSearch) || items.some((item) => item.product_code?.toLowerCase().includes(normalizedSearch))) && (orderStatus === "all" || order.status === orderStatus) && (paymentMethod === "all" || order.payment === paymentMethod) && (paymentStatus === "all" || (order.payment_status ?? "not_applicable") === paymentStatus);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-4xl",
			children: "Orders"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-3 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs md:col-span-2",
					children: ["Search order code, product code, customer, or phone", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: search,
						onChange: (event) => setSearch(event.target.value),
						placeholder: "Order code or SKU",
						className: `${input} mt-2 w-full`
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs",
					children: ["Order status", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: orderStatus,
						onChange: (event) => setOrderStatus(event.target.value),
						className: `${input} mt-2 w-full capitalize`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "All order statuses"
						}), orderStatuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: status,
							children: status
						}, status))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs",
					children: ["Payment method", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: paymentMethod,
						onChange: (event) => setPaymentMethod(event.target.value),
						className: `${input} mt-2 w-full`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "All payment methods"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "cod",
								children: "Cash on delivery"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "bank",
								children: "Online bank transfer"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs md:col-start-3 md:col-span-2",
					children: ["Payment status", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: paymentStatus,
						onChange: (event) => setPaymentStatus(event.target.value),
						className: `${input} mt-2 w-full capitalize`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "All payment statuses"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "not_applicable",
								children: "Not applicable"
							}),
							paymentStatuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: status,
								children: paymentStatusLabel(status)
							}, status))
						]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 divide-y border bg-card",
			children: [
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "p-6 text-sm text-destructive",
					children: ["Orders could not be loaded: ", error.message]
				}),
				list.map((order) => {
					const items = order.items ?? [];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto_auto] md:items-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => setOpen(open === order.id ? null : order.id),
										className: "min-w-0 text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "truncate",
											children: [
												order.order_number,
												" · ",
												order.customer_name
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												new Date(order.created_at).toLocaleString("en-PK"),
												" · ",
												order.phone
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPKR(order.total) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs uppercase text-muted-foreground",
										children: order.payment === "bank" ? "Online bank transfer" : "Cash on delivery"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: order.status,
										onChange: (event) => void updateOrderStatus(order.id, event.target.value),
										className: `${input} capitalize`,
										"aria-label": `Order status for ${order.order_number}`,
										children: orderStatuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: status,
											children: status
										}, status))
									})
								]
							}),
							order.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => void updateOrderStatus(order.id, "confirmed"),
									className: "text-xs underline",
									children: "Confirm order"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										if (window.confirm("Reject this order?")) updateOrderStatus(order.id, "rejected");
									},
									className: "text-xs text-destructive underline",
									children: "Reject order"
								})]
							}),
							open === order.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-5 bg-muted p-4 md:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "eyebrow md:col-span-2",
										children: ["Order code · ", order.order_number]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "eyebrow",
											children: "Customer and delivery"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2",
											children: [
												order.customer_name,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												order.phone,
												order.email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}), order.email] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												order.address,
												", ",
												order.city
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2 text-xs text-muted-foreground",
											children: ["Ordered ", new Date(order.created_at).toLocaleString("en-PK")]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "eyebrow",
											children: "Payment"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2",
											children: [
												"Method: ",
												order.payment === "bank" ? "Online bank transfer" : "Cash on delivery",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												"Status: ",
												paymentStatusLabel(order.payment_status),
												order.sender_account_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
													"Sender account name: ",
													order.sender_account_name
												] }),
												order.transaction_number && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
													"Transaction number: ",
													order.transaction_number
												] }),
												order.payment_reference && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
													"Payment reference: ",
													order.payment_reference
												] })
											]
										}),
										order.payment === "bank" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "mt-3 block text-xs",
											children: ["Payment verification", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: order.payment_status ?? "pending_verification",
												onChange: (event) => void setPaymentVerification(order.id, event.target.value),
												className: `${input} mt-1 w-full capitalize`,
												children: paymentStatuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: status,
													children: paymentStatusLabel(status)
												}, status))
											})]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "md:col-span-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "eyebrow",
												children: "Ordered products"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2 space-y-3",
												children: items.map((item, index) => {
													const unitPrice = item.unit_price ?? item.price ?? 0;
													const lineTotal = item.total_price ?? unitPrice * item.qty;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-3 border-b border-border/60 pb-3 last:border-0",
														children: [
															item.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: resolveImage(item.image),
																alt: "",
																className: "h-16 w-12 object-cover"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0 flex-1",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.name ?? "Product" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-xs text-muted-foreground",
																		children: [
																			"Product code: ",
																			item.product_code ?? "Not recorded",
																			" · Size:",
																			" ",
																			item.size ?? "—",
																			item.color ? ` · Color: ${item.color}` : ""
																		]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-xs text-muted-foreground",
																		children: [
																			item.qty,
																			" × ",
																			formatPKR(unitPrice)
																		]
																	})
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: formatPKR(lineTotal) })
														]
													}, `${item.product_code ?? item.slug ?? item.name}-${index}`);
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-3 text-right text-xs text-muted-foreground",
												children: [
													"Shipping ",
													formatPKR(order.shipping),
													" · Total ",
													formatPKR(order.total)
												]
											})
										]
									})
								]
							})
						]
					}, order.id);
				}),
				!error && !list.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "p-6 text-sm text-muted-foreground",
					children: "No orders."
				})
			]
		})
	] });
}
//#endregion
export { Orders as component };
