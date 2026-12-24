import { redirectDocument } from "react-router";

/**
 * The home page is the portfolio in public/index.html, which Cloudflare serves
 * before this Worker runs. Links from the blog, and the old About, Projects and
 * wiki addresses, need a full page load to reach it.
 */
export function loader() {
	return redirectDocument("/index.html");
}

export default function PortfolioRedirect() {
	return null;
}
