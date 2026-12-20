import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as useSettings } from "./settings-B5yBDcvs.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { i as slugify, r as resolveImage, t as formatPKR } from "./products-CnWO9-_N.mjs";
import { o as btn, s as btnOutline } from "./site-LCWq8Ezq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.products-DbfAX2uT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var blank = {
	slug: "",
	name: "",
	category: "women",
	price: 0,
	sale_price: null,
	image: "",
	tags: [],
	sizes: [
		"S",
		"M",
		"L"
	],
	colors: [],
	description: "",
	stock: 10,
	active: true
};
var input = "w-full border bg-background px-3 py-2 text-sm";
function Products() {
	const qc = useQueryClient();
	const categories = useSettings().categories;
	const [edit, setEdit] = (0, import_react.useState)(null);
	const { data = [] } = useQuery({
		queryKey: ["admin", "products"],
		queryFn: async () => (await supabase.from("products").select("*").order("created_at", { ascending: false })).data ?? []
	});
	const refresh = () => {
		qc.invalidateQueries({ queryKey: ["admin"] });
		qc.invalidateQueries({ queryKey: ["products"] });
	};
	async function remove(id) {
		if (!confirm("Delete this product?")) return;
		const { error } = await supabase.from("products").delete().eq("id", id);
		if (error) return void toast.error(error.message);
		refresh();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Products"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => {
					const category = categories.find((item) => item.enabled);
					if (!category) return void toast.error("Enable a category before adding products.");
					setEdit({
						...blank,
						category: category.id
					});
				},
				className: btn,
				children: "Add product"
			})]
		}),
		edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
			row: edit,
			onClose: () => setEdit(null),
			onSaved: () => {
				setEdit(null);
				refresh();
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 divide-y border bg-card",
			children: data.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-4 p-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: resolveImage(p.image),
						alt: "",
						className: "h-16 w-12 bg-muted object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate",
							children: [
								p.name,
								" ",
								!p.active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: "(hidden)"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								p.product_code,
								" · ",
								p.category,
								" · ",
								formatPKR(p.sale_price ?? p.price),
								" · stock",
								" ",
								p.stock
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setEdit(p),
							className: "underline",
							children: "Edit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => remove(p.id),
							className: "text-destructive",
							children: "Delete"
						})]
					})
				]
			}, p.id))
		})
	] });
}
function Editor({ row, onClose, onSaved }) {
	const configuredCategories = useSettings().categories;
	const categories = configuredCategories.some((category) => category.id === row.category) ? configuredCategories : [...configuredCategories, {
		id: row.category,
		label: row.category,
		enabled: false,
		position: configuredCategories.length
	}];
	const [r, setR] = (0, import_react.useState)(row);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const set = (k, v) => setR((x) => ({
		...x,
		[k]: v
	}));
	async function upload(file) {
		setBusy(true);
		const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "")}`;
		const up = await supabase.storage.from("products").upload(path, file);
		if (up.error) {
			setBusy(false);
			toast.error(up.error.message);
			return;
		}
		const signed = await supabase.storage.from("products").createSignedUrl(path, 31536e4);
		setBusy(false);
		if (signed.error) return void toast.error(signed.error.message);
		set("image", signed.data.signedUrl);
	}
	async function save(e) {
		e.preventDefault();
		if (!r.image) return void toast.error("Please add a photo");
		setBusy(true);
		const payload = {
			...r,
			slug: r.slug || slugify(r.name)
		};
		const { error } = r.id ? await supabase.from("products").update(payload).eq("id", r.id) : await supabase.from("products").insert(payload);
		setBusy(false);
		if (error) return void toast.error(error.message.includes("duplicate") ? "Another product already uses this web address" : error.message);
		toast.success("Product saved");
		onSaved();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: save,
		className: "mt-6 grid gap-4 border bg-card p-5 md:grid-cols-[160px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [r.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: resolveImage(r.image),
			alt: "",
			className: "aspect-[3/4] w-full bg-muted object-cover"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid aspect-[3/4] place-items-center bg-muted text-xs text-muted-foreground",
			children: "No photo"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-2 block cursor-pointer text-center text-xs underline",
			children: [busy ? "Uploading…" : "Upload photo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: (e) => e.target.files?.[0] && upload(e.target.files[0])
			})]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs sm:col-span-2",
					children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						className: input,
						value: r.name,
						onChange: (e) => set("name", e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs sm:col-span-2",
					children: ["Product code", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: input,
						value: r.product_code ?? "Generated automatically when saved",
						disabled: true,
						readOnly: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs",
					children: ["Web address", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: input,
						placeholder: slugify(r.name),
						value: r.slug,
						onChange: (e) => set("slug", slugify(e.target.value))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs",
					children: ["Category", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: input,
						value: r.category,
						onChange: (e) => set("category", e.target.value),
						children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: category.id,
							children: [category.label, category.enabled ? "" : " (disabled)"]
						}, category.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs",
					children: ["Price (Rs.)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						type: "number",
						min: 0,
						className: input,
						value: r.price,
						onChange: (e) => set("price", Number(e.target.value))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs",
					children: ["Sale price (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 0,
						className: input,
						value: r.sale_price ?? "",
						onChange: (e) => set("sale_price", e.target.value ? Number(e.target.value) : null)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs",
					children: ["Sizes (comma separated)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: input,
						value: r.sizes.join(", "),
						onChange: (e) => set("sizes", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs",
					children: ["Colors (comma separated; optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: input,
						value: r.colors.join(", "),
						onChange: (e) => set("colors", [...new Set(e.target.value.split(",").map((color) => color.trim()).filter(Boolean))])
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs",
					children: ["Stock", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 0,
						className: input,
						value: r.stock,
						onChange: (e) => set("stock", Number(e.target.value))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs sm:col-span-2",
					children: ["Description", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 3,
						className: input,
						value: r.description,
						onChange: (e) => set("description", e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-5 text-sm sm:col-span-2",
					children: [[["new", "New arrival"], ["best", "Best seller"]].map(([t, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: r.tags.includes(t),
							onChange: (e) => set("tags", e.target.checked ? [...r.tags, t] : r.tags.filter((x) => x !== t))
						}), l]
					}, t)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: r.active,
							onChange: (e) => set("active", e.target.checked)
						}), "Visible in shop"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3 sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						disabled: busy,
						className: btn,
						children: "Save"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: btnOutline,
						children: "Cancel"
					})]
				})
			]
		})]
	});
}
//#endregion
export { Products as component };
