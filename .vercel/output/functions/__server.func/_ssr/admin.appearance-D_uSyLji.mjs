import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { a as useSettings, i as themeCss, n as defaultSettings } from "./settings-B5yBDcvs.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { o as btn, s as btnOutline } from "./site-LCWq8Ezq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.appearance-D_uSyLji.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var colorLabels = [
	["primary", "Primary"],
	["secondary", "Secondary"],
	["accent", "Accent"],
	["background", "Background"],
	["text", "Text"],
	["button", "Button"],
	["buttonHover", "Button hover"],
	["border", "Border"],
	["sale", "Sale badge"],
	["announce", "Announcement bar"]
];
var input = "w-full border bg-background px-3 py-2 text-sm";
function Appearance() {
	const current = useSettings();
	const qc = useQueryClient();
	const [s, setS] = (0, import_react.useState)(current);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setS(current), [current]);
	const color = (k, v) => setS((x) => ({
		...x,
		colors: {
			...x.colors,
			[k]: v
		}
	}));
	const line = (k, v) => setS((x) => ({
		...x,
		line: {
			...x.line,
			[k]: v
		}
	}));
	const store = (k, v) => setS((x) => ({
		...x,
		store: {
			...x.store,
			[k]: v
		}
	}));
	async function save() {
		setBusy(true);
		const { error } = await supabase.from("site_settings").upsert({
			id: 1,
			data: s,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).select("id").single();
		setBusy(false);
		if (error) return void toast.error(error.message);
		qc.setQueryData(["settings"], s);
		toast.success("Saved — your shop is updated");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: themeCss(s) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Appearance"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "Changes preview here instantly. Press Save to publish them to the shop."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Colours"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-3 sm:grid-cols-2",
					children: colorLabels.map(([k, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "color",
								value: s.colors[k],
								onChange: (e) => color(k, e.target.value),
								className: "h-9 w-12 shrink-0 cursor-pointer border"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 flex-1",
								children: l
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-muted-foreground",
								children: s.colors[k]
							})
						]
					}, k))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: "Colour line"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "color-line mt-4" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: s.line.enabled,
									onChange: (e) => line("enabled", e.target.checked)
								}), "Show the line"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: s.line.animated,
									onChange: (e) => line("animated", e.target.checked)
								}), "Animated (off = still)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs",
								children: [
									"Thickness: ",
									s.line.thickness,
									"px",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 1,
										max: 8,
										value: s.line.thickness,
										onChange: (e) => line("thickness", Number(e.target.value)),
										className: "w-full"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs",
								children: [
									"Speed: ",
									s.line.speed,
									"s per loop (higher = slower)",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 2,
										max: 30,
										value: s.line.speed,
										onChange: (e) => line("speed", Number(e.target.value)),
										className: "w-full"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs",
								children: [
									"Direction: ",
									s.line.direction,
									"°",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 360,
										step: 15,
										value: s.line.direction,
										onChange: (e) => line("direction", Number(e.target.value)),
										className: "w-full"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-3 text-xs",
								children: [
									"c1",
									"c2",
									"c3"
								].map((k, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-1",
									children: [
										"Colour ",
										i + 1,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "color",
											value: s.line[k],
											onChange: (e) => line(k, e.target.value),
											className: "h-8 w-10 border"
										})
									]
								}, k))
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Store details"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-3 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs sm:col-span-2",
							children: ["Announcement bar text", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: input,
								value: s.store.announcement,
								onChange: (e) => store("announcement", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs",
							children: ["Free delivery over (Rs.)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								className: input,
								value: s.store.freeShippingOver,
								onChange: (e) => store("freeShippingOver", Number(e.target.value))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs",
							children: ["Delivery fee (Rs.)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								className: input,
								value: s.store.shippingFee,
								onChange: (e) => store("shippingFee", Number(e.target.value))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs",
							children: ["Contact email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: input,
								value: s.store.email,
								onChange: (e) => store("email", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs",
							children: ["Phone", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: input,
								value: s.store.phone,
								onChange: (e) => store("phone", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs sm:col-span-2",
							children: ["Opening hours", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: input,
								value: s.store.hours,
								onChange: (e) => store("hours", e.target.value)
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					disabled: busy,
					onClick: save,
					className: btn,
					children: busy ? "Saving…" : "Save"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setS(defaultSettings),
					className: btnOutline,
					children: "Reset to default"
				})]
			})
		]
	});
}
//#endregion
export { Appearance as component };
