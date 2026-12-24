import { redirect } from "react-router";

/**
 * Short, shareable address for the public Builds & Bots Guides page.
 * Uses a 302 so the page can move without breaking links already shared.
 */
export function loader() {
	return redirect(
		"https://pouncing-cashew-f84.notion.site/The-Builds-Bots-Guides-4286ccf603cf814982e1ef0da595069e",
	);
}

export default function GuidesRedirect() {
	return null;
}
