import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useSettings } from "./settings-B5yBDcvs.mjs";
import { t as hero_default } from "./hero-F-D-3Ttf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-DsZ6DeLA.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
	const { about } = useSettings();
	const introduction = about.introduction.split(/\n{2,}/).filter(Boolean);
	const story = about.story.split(/\n{2,}/).filter(Boolean);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-5 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow text-muted-foreground",
				children: "About us"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-5xl md:text-6xl",
				children: about.heading
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: hero_default,
				alt: "Two models in matching cream linen blazers",
				loading: "lazy",
				className: "mt-10 aspect-[16/9] w-full object-cover object-top"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-8 text-muted-foreground md:grid-cols-2",
				children: introduction.map((paragraph, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "whitespace-pre-line",
					children: paragraph
				}, index))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-16 max-w-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-4xl",
					children: about.storyHeading
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 space-y-4 leading-relaxed text-muted-foreground",
					children: story.map((paragraph, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "whitespace-pre-line",
						children: paragraph
					}, index))
				})]
			})
		]
	});
}
//#endregion
export { About as component };
