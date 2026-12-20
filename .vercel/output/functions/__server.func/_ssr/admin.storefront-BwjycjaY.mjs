import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { a as useSettings } from "./settings-B5yBDcvs.mjs";
import { t as supabase } from "./client-CGGR-wWj.mjs";
import { o as btn, s as btnOutline } from "./site-LCWq8Ezq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.storefront-BwjycjaY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var input = "mt-1 w-full border bg-background px-3 py-2 text-sm";
function isValidHref(value) {
	if (value.startsWith("/")) return !value.startsWith("//");
	try {
		const url = new URL(value);
		return url.protocol === "https:" || url.protocol === "http:";
	} catch {
		return false;
	}
}
function Storefront() {
	const current = useSettings();
	const queryClient = useQueryClient();
	const [settings, setSettings] = (0, import_react.useState)(current);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [imageBusy, setImageBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setSettings(current), [current]);
	function updateHero(patch) {
		setSettings((state) => ({
			...state,
			hero: {
				...state.hero,
				...patch
			}
		}));
	}
	function updateHeroButton(key, patch) {
		setSettings((state) => ({
			...state,
			hero: {
				...state.hero,
				[key]: {
					...state.hero[key],
					...patch
				}
			}
		}));
	}
	function update(key, value) {
		setSettings((state) => ({
			...state,
			[key]: value
		}));
	}
	async function uploadHeroImage(file) {
		const extension = {
			"image/avif": "avif",
			"image/jpeg": "jpg",
			"image/png": "png",
			"image/webp": "webp"
		}[file.type];
		if (!extension) return void toast.error("Choose a JPG, PNG, WebP, or AVIF image.");
		if (file.size > 10485760) return void toast.error("Hero images must be 10 MB or smaller.");
		setImageBusy(true);
		const path = `hero/${crypto.randomUUID()}.${extension}`;
		const bucket = supabase.storage.from("products");
		const { error } = await bucket.upload(path, file, {
			cacheControl: "31536000",
			contentType: file.type,
			upsert: false
		});
		if (error) {
			setImageBusy(false);
			const message = error.message.includes("Bucket not found") ? "The product image bucket is missing. Apply the Supabase storage migration to this project and retry." : error.message;
			toast.error(`Could not upload hero image: ${message}`);
			return;
		}
		const { data, error: signedUrlError } = await bucket.createSignedUrl(path, 31536e4);
		if (signedUrlError) {
			setImageBusy(false);
			toast.error(`Could not prepare hero image: ${signedUrlError.message}`);
			return;
		}
		updateHero({ image: data.signedUrl });
		setImageBusy(false);
		toast.success("Hero image uploaded. Save storefront settings to publish it.");
	}
	function updateNavigation(id, patch) {
		update("navigation", settings.navigation.map((item) => item.id === id ? {
			...item,
			...patch
		} : item));
	}
	function updateCategory(id, patch) {
		update("categories", settings.categories.map((category) => category.id === id ? {
			...category,
			...patch
		} : category));
	}
	function addNavigation() {
		update("navigation", [...settings.navigation, {
			id: crypto.randomUUID(),
			label: "New link",
			href: "/shop",
			enabled: true,
			position: settings.navigation.length
		}]);
	}
	function addCategory() {
		update("categories", [...settings.categories, {
			id: `new-category-${crypto.randomUUID().slice(0, 8)}`,
			label: "New category",
			enabled: true,
			position: settings.categories.length
		}]);
	}
	function removeNavigation(id) {
		if (!window.confirm("Delete this navigation item?")) return;
		update("navigation", settings.navigation.filter((item) => item.id !== id));
	}
	async function removeCategory(id) {
		if (settings.categories.length === 1) return void toast.error("Keep at least one category for products.");
		if (!window.confirm("Delete this category? Products assigned to it must be moved first.")) return;
		const { count, error } = await supabase.from("products").select("id", {
			count: "exact",
			head: true
		}).eq("category", id);
		if (error) return void toast.error(`Could not check products: ${error.message}`);
		if (count) return void toast.error("Move or delete its products before deleting this category.");
		update("categories", settings.categories.filter((category) => category.id !== id));
	}
	function validate() {
		if (!settings.branding.name.trim() || settings.branding.name.length > 80) return "Store name must be between 1 and 80 characters.";
		if (settings.branding.tagline.length > 180) return "Website tagline must be 180 characters or fewer.";
		if (!settings.hero.heading.trim() || settings.hero.heading.length > 200) return "Hero heading must be between 1 and 200 characters.";
		if (settings.hero.eyebrow.length > 200) return "Hero subtitle must be 200 characters or fewer.";
		if (!settings.hero.imageAlt.trim() || settings.hero.imageAlt.length > 300) return "Hero image description must be between 1 and 300 characters.";
		if (!settings.about.heading.trim() || !settings.about.storyHeading.trim()) return "About and story headings cannot be empty.";
		if (settings.about.introduction.length > 1e4 || settings.about.story.length > 1e4) return "About content must be 10,000 characters or fewer per section.";
		if (new Set(settings.navigation.map((item) => item.id)).size !== settings.navigation.length) return "Navigation item IDs must be unique.";
		if (settings.navigation.some((item) => !item.label.trim() || item.label.length > 80 || !isValidHref(item.href) || !Number.isInteger(item.position) || item.position < 0)) return "Every navigation item needs a short label and a valid site or http(s) link.";
		if (new Set(settings.categories.map((category) => category.id)).size !== settings.categories.length) return "Category IDs must be unique.";
		if (settings.categories.some((category) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(category.id) || !category.label.trim() || category.label.length > 80 || !Number.isInteger(category.position) || category.position < 0)) return "Category IDs must be unique lowercase URL slugs, category labels must be short, and positions must be valid.";
		for (const button of [settings.hero.primaryButton, settings.hero.secondaryButton]) if (button.enabled && (!button.label.trim() || button.label.length > 80 || !isValidHref(button.href))) return "Enabled hero buttons need a short label and a valid site or http(s) link.";
		return null;
	}
	async function save() {
		const validationError = validate();
		if (validationError) return void toast.error(validationError);
		setBusy(true);
		const { error } = await supabase.from("site_settings").upsert({
			id: 1,
			data: settings,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).select("id").single();
		setBusy(false);
		if (error) return void toast.error(`Could not save storefront settings: ${error.message}`);
		queryClient.setQueryData(["settings"], settings);
		toast.success("Storefront settings saved");
	}
	const textField = (label, value, onChange, options) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-xs",
		children: [label, options?.multiline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			rows: options.rows ?? 4,
			className: input,
			value,
			onChange: (event) => onChange(event.target.value)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: input,
			value,
			onChange: (event) => onChange(event.target.value)
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-4xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Storefront"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "Manage branding, homepage content, navigation, and product categories."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Branding"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-4 sm:grid-cols-2",
					children: [textField("Store name", settings.branding.name, (name) => update("branding", {
						...settings.branding,
						name
					})), textField("Website tagline", settings.branding.tagline, (tagline) => update("branding", {
						...settings.branding,
						tagline
					}))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Homepage hero"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-[minmax(0,240px)_1fr]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: settings.hero.image || "/assets/hero-DZr_ndOl.jpg",
								alt: settings.hero.imageAlt,
								className: "aspect-[16/10] w-full bg-muted object-cover object-top"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-xs",
										children: ["Hero banner image (JPG, PNG, WebP, or AVIF; 10 MB maximum)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "image/jpeg,image/png,image/webp,image/avif",
											disabled: imageBusy || busy,
											className: "mt-2 block w-full text-sm",
											onChange: (event) => {
												const file = event.currentTarget.files?.[0];
												event.currentTarget.value = "";
												if (file) uploadHeroImage(file);
											}
										})]
									}),
									settings.hero.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										disabled: imageBusy || busy,
										onClick: () => updateHero({ image: "" }),
										className: "text-xs underline",
										children: "Use original hero image"
									}),
									textField("Image description (alt text)", settings.hero.imageAlt, (imageAlt) => updateHero({ imageAlt })),
									imageBusy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Uploading image…"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: settings.hero.subtitleEnabled,
								onChange: (event) => updateHero({ subtitleEnabled: event.target.checked })
							}), "Show subtitle"]
						}),
						textField("Subtitle", settings.hero.eyebrow, (eyebrow) => updateHero({ eyebrow })),
						textField("Main heading", settings.hero.heading, (heading) => updateHero({ heading })),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 md:grid-cols-2",
							children: ["primaryButton", "secondaryButton"].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 border p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg",
										children: key === "primaryButton" ? "First button" : "Second button"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: settings.hero[key].enabled,
											onChange: (event) => updateHeroButton(key, { enabled: event.target.checked })
										}), "Enabled"]
									}),
									textField("Button text", settings.hero[key].label, (label) => updateHeroButton(key, { label })),
									textField("Button link", settings.hero[key].href, (href) => updateHeroButton(key, { href }))
								]
							}, key))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "About us and our story"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-4",
					children: [
						textField("About heading", settings.about.heading, (heading) => update("about", {
							...settings.about,
							heading
						})),
						textField("Store introduction (separate paragraphs with a blank line)", settings.about.introduction, (introduction) => update("about", {
							...settings.about,
							introduction
						}), {
							multiline: true,
							rows: 7
						}),
						textField("Our Story heading", settings.about.storyHeading, (storyHeading) => update("about", {
							...settings.about,
							storyHeading
						})),
						textField("Our Story content", settings.about.story, (story) => update("about", {
							...settings.about,
							story
						}), {
							multiline: true,
							rows: 6
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: "Header navigation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "Links are shown in ascending position order."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: addNavigation,
						className: btnOutline,
						children: "Add menu item"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-3",
					children: [settings.navigation.slice().sort((a, b) => a.position - b.position).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 border p-4 md:grid-cols-[1fr_1.5fr_90px_auto_auto] md:items-end",
						children: [
							textField("Label", item.label, (label) => updateNavigation(item.id, { label })),
							textField("Link", item.href, (href) => updateNavigation(item.id, { href })),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs",
								children: ["Position", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									className: input,
									value: item.position,
									onChange: (event) => updateNavigation(item.id, { position: Number(event.target.value) })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 pb-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: item.enabled,
									onChange: (event) => updateNavigation(item.id, { enabled: event.target.checked })
								}), "Enabled"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => removeNavigation(item.id),
								className: "pb-2 text-xs text-destructive underline",
								children: "Delete"
							})
						]
					}, item.id)), !settings.navigation.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No menu items. Add one to show navigation links."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: "Categories"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "Disabled categories and their products are hidden from the shop and homepage."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: addCategory,
						className: btnOutline,
						children: "Add category"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-3",
					children: [settings.categories.slice().sort((a, b) => a.position - b.position).map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 border p-4 sm:grid-cols-[1fr_1fr_90px_auto_auto] sm:items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs",
								children: ["Category ID", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									value: category.id,
									disabled: current.categories.some((item) => item.id === category.id),
									onChange: (event) => updateCategory(category.id, { id: event.target.value })
								})]
							}),
							textField("Label", category.label, (label) => updateCategory(category.id, { label })),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs",
								children: ["Position", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									className: input,
									value: category.position,
									onChange: (event) => updateCategory(category.id, { position: Number(event.target.value) })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 pb-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: category.enabled,
									onChange: (event) => updateCategory(category.id, { enabled: event.target.checked })
								}), "Enabled"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => void removeCategory(category.id),
								className: "pb-2 text-xs text-destructive underline",
								children: "Delete"
							})
						]
					}, category.id)), !settings.categories.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No categories. Add one before publishing products."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					disabled: busy || imageBusy,
					onClick: () => void save(),
					className: btn,
					children: busy ? "Saving…" : "Save storefront settings"
				})
			})
		]
	});
}
//#endregion
export { Storefront as component };
