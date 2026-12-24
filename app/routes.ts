import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/portfolio-redirect.tsx"),
	route("about", "routes/portfolio-redirect.tsx", { id: "about" }),
	route("projects", "routes/portfolio-redirect.tsx", { id: "projects" }),
	route("blog", "routes/blog.tsx"),
	route("blog/:slug", "routes/blog.$slug.tsx"),
	route("wiki", "routes/portfolio-redirect.tsx", { id: "wiki" }),
	route("robots.txt", "routes/robots.ts"),
	route("sitemap.xml", "routes/sitemap.ts"),
	route("voight-kampff", "routes/voight-kampff.tsx"),
	route("ascii", "routes/ascii-redirect.tsx"),
	route("vk", "routes/ascii-redirect.tsx", { id: "vk-alias" }),
	route("guides", "routes/guides-redirect.tsx"),
	route("api/vk/analyze", "routes/api.vk.analyze.tsx"),
	route("api/subscribe", "routes/api.subscribe.tsx"),
	route("api/traffic", "routes/api.traffic.tsx"),

	// CRM — public lead capture only
	route("api/crm/submit", "routes/api.crm.submit.tsx"),
] satisfies RouteConfig;
