import type { Route } from "./+types/api.traffic";

/** The portfolio's view counter. The count lives in the "portfolio" Pages project. */
const COUNTER = "https://portfolio-ag9.pages.dev/api/traffic";

export async function action({ request }: Route.ActionArgs) {
	const { trackView, trackUnique } = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
	return fetch(COUNTER, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ trackView: trackView === true, trackUnique: trackUnique === true }),
	});
}

export function loader() {
	return Response.json({ error: "Method not allowed" }, { status: 405 });
}
