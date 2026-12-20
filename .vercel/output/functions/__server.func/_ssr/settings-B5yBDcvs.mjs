import { n as fetchSettings } from "./store.functions-Ceo7Hbl2.mjs";
import { r as useQuery, t as queryOptions } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-B5yBDcvs.js
var defaultSettings = {
	colors: {
		primary: "#111111",
		secondary: "#E8DFD0",
		accent: "#1F2D4D",
		background: "#F7F4EE",
		text: "#111111",
		button: "#111111",
		buttonHover: "#1F2D4D",
		border: "#D9D1C3",
		sale: "#A33A2B",
		announce: "#1F2D4D"
	},
	line: {
		enabled: true,
		animated: true,
		thickness: 2,
		speed: 9,
		c1: "#1F2D4D",
		c2: "#D8CBB4",
		c3: "#111111",
		direction: 90
	},
	store: {
		announcement: "Free delivery across Pakistan on orders over Rs. 5,000",
		freeShippingOver: 5e3,
		shippingFee: 250,
		email: "hello@clothing.pk",
		phone: "+92 300 0000000",
		hours: "Mon–Sat, 10am–7pm"
	},
	branding: {
		name: "CLOTHING",
		tagline: "Modern western wear, made in Pakistan."
	},
	hero: {
		image: "",
		imageAlt: "Woman and man wearing cream linen blazers with black trousers",
		eyebrow: "Modern western wear, designed in Pakistan",
		subtitleEnabled: true,
		heading: "Quiet tailoring for loud cities.",
		primaryButton: {
			label: "Shop Women",
			href: "/shop?category=women",
			enabled: true
		},
		secondaryButton: {
			label: "Shop Men",
			href: "/shop?category=men",
			enabled: true
		}
	},
	about: {
		heading: "Designed in Pakistan, for a modern wardrobe.",
		introduction: "Clothing began with a simple idea: western essentials, cut and finished with the same care as couture — at prices that make sense at home.\n\nEvery piece is made in small runs with local workshops, using natural fabrics chosen to work in our climate, from Karachi summers to Islamabad winters.",
		storyHeading: "Our story",
		story: "We believe thoughtful design and considered materials make clothing worth keeping. Each collection is shaped by the people, places, and everyday rhythms of Pakistan."
	},
	navigation: [
		{
			id: "shop",
			label: "Shop",
			href: "/shop",
			enabled: true,
			position: 0
		},
		{
			id: "women",
			label: "Women",
			href: "/shop?category=women",
			enabled: true,
			position: 1
		},
		{
			id: "men",
			label: "Men",
			href: "/shop?category=men",
			enabled: true,
			position: 2
		},
		{
			id: "new",
			label: "New Arrivals",
			href: "/shop?tag=new",
			enabled: true,
			position: 3
		},
		{
			id: "best",
			label: "Best Sellers",
			href: "/shop?tag=best",
			enabled: true,
			position: 4
		},
		{
			id: "about",
			label: "About",
			href: "/about",
			enabled: true,
			position: 5
		},
		{
			id: "contact",
			label: "Contact",
			href: "/contact",
			enabled: true,
			position: 6
		}
	],
	categories: [{
		id: "women",
		label: "Women",
		enabled: true,
		position: 0
	}, {
		id: "men",
		label: "Men",
		enabled: true,
		position: 1
	}],
	payments: {
		codEnabled: true,
		bankEnabled: false,
		bankName: "",
		accountHolder: "",
		accountNumber: "",
		iban: "",
		branch: "",
		branchCode: "",
		instructions: ""
	}
};
function mergeSettings(raw) {
	const r = raw ?? {};
	return {
		colors: {
			...defaultSettings.colors,
			...r.colors ?? {}
		},
		line: {
			...defaultSettings.line,
			...r.line ?? {}
		},
		store: {
			...defaultSettings.store,
			...r.store ?? {}
		},
		branding: {
			...defaultSettings.branding,
			...r.branding ?? {}
		},
		hero: {
			...defaultSettings.hero,
			...r.hero ?? {},
			primaryButton: {
				...defaultSettings.hero.primaryButton,
				...r.hero?.primaryButton ?? {}
			},
			secondaryButton: {
				...defaultSettings.hero.secondaryButton,
				...r.hero?.secondaryButton ?? {}
			}
		},
		about: {
			...defaultSettings.about,
			...r.about ?? {}
		},
		navigation: Array.isArray(r.navigation) ? r.navigation : defaultSettings.navigation,
		categories: Array.isArray(r.categories) ? r.categories : defaultSettings.categories,
		payments: {
			...defaultSettings.payments,
			...r.payments ?? {}
		}
	};
}
var settingsQuery = queryOptions({
	queryKey: ["settings"],
	queryFn: async () => mergeSettings(JSON.parse(await fetchSettings()))
});
var useSettings = () => useQuery(settingsQuery).data ?? defaultSettings;
function categoryFromHref(href) {
	return new URL(href, "https://store.invalid").searchParams.get("category");
}
function themeCss(s) {
	const c = s.colors, l = s.line;
	return `:root{--primary:${c.primary};--secondary:${c.secondary};--cream:${c.secondary};--accent:${c.accent};--ring:${c.accent};--background:${c.background};--foreground:${c.text};--card-foreground:${c.text};--btn:${c.button};--btn-hover:${c.buttonHover};--border:${c.border};--input:${c.border};--sale:${c.sale};--announce:${c.announce};--line-1:${l.c1};--line-2:${l.c2};--line-3:${l.c3};--line-speed:${l.speed}s;--line-h:${l.thickness}px;--line-dir:${l.direction}deg;}` + (l.enabled ? "" : ".color-line{display:none}") + (l.animated ? "" : ".color-line{animation:none!important}");
}
//#endregion
export { useSettings as a, themeCss as i, defaultSettings as n, settingsQuery as r, categoryFromHref as t };
