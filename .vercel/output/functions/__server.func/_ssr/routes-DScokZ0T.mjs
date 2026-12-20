import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useSettings, t as categoryFromHref } from "./settings-B5yBDcvs.mjs";
import { a as useProducts } from "./products-CnWO9-_N.mjs";
import { i as ProductCard, o as btn, s as btnOutline } from "./site-LCWq8Ezq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DScokZ0T.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const products = useProducts();
	const settings = useSettings();
	const categories = settings.categories.filter((category) => category.enabled).sort((a, b) => a.position - b.position);
	const visibleCategoryIds = new Set(categories.map((category) => category.id));
	const visibleProducts = products.filter((product) => visibleCategoryIds.has(product.category));
	const canShowHeroButton = (href) => {
		const category = categoryFromHref(href);
		return !category || visibleCategoryIds.has(category);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: settings.hero.image || "/assets/hero-DZr_ndOl.jpg",
				alt: settings.hero.imageAlt,
				width: 1600,
				height: 1008,
				className: "h-[78vh] w-full object-cover object-top"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex items-end bg-gradient-to-t from-foreground/50 to-transparent",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto w-full max-w-7xl px-5 pb-16 text-primary-foreground animate-fade-in",
					children: [
						settings.hero.subtitleEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: settings.hero.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 max-w-2xl font-display text-5xl leading-none md:text-7xl",
							children: settings.hero.heading
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex gap-3",
							children: [settings.hero.primaryButton.enabled && canShowHeroButton(settings.hero.primaryButton.href) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: settings.hero.primaryButton.href,
								className: "inline-flex bg-background px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-foreground hover:bg-cream",
								children: settings.hero.primaryButton.label
							}), settings.hero.secondaryButton.enabled && canShowHeroButton(settings.hero.secondaryButton.href) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: settings.hero.secondaryButton.href,
								className: "inline-flex border border-primary-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em]",
								children: settings.hero.secondaryButton.label
							})]
						})
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-5 py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-muted-foreground",
					children: "Just landed"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-4xl md:text-5xl",
					children: "New Arrivals"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/shop",
					search: { tag: "new" },
					className: "text-xs uppercase tracking-[0.2em] underline underline-offset-4",
					children: "View all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4",
				children: visibleProducts.filter((p) => p.tags.includes("new")).slice(0, 4).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { p }, p.slug))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "color-line mx-auto max-w-7xl opacity-60" }),
		categories.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto grid max-w-7xl gap-5 px-5 py-20 sm:grid-cols-2",
			children: categories.map((category, index) => {
				const image = visibleProducts.find((product) => product.category === category.id)?.image ?? (index % 2 === 0 ? "/assets/p1-BuH2vToE.jpg" : "/assets/p2-C6A7sHJf.jpg");
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/shop",
					search: { category: category.id },
					className: "group relative overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: image,
						alt: `${category.label} collection`,
						loading: "lazy",
						width: 768,
						height: 1024,
						className: "aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-6 left-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-4xl",
							children: category.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mt-1",
							children: "Explore →"
						})]
					})]
				}, category.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-3xl px-5 py-24 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-muted-foreground",
						children: "Our philosophy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-4xl leading-tight md:text-5xl",
						children: "Fewer pieces. Better fabric. Made to be worn for years."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/about",
						className: `${btnOutline} mt-8`,
						children: "Our story"
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-5 py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-4xl md:text-5xl",
					children: "Best Sellers"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4",
					children: visibleProducts.filter((p) => p.tags.includes("best")).slice(0, 4).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { p }, p.slug))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						className: btn,
						children: "Shop everything"
					})
				})
			]
		})
	] });
}
//#endregion
export { Home as component };
