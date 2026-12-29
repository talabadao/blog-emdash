import { getEmDashCollection } from "emdash";

/** Slugs of posts that are live, so pages never link to a post that 404s. */
export async function getPublishedPostSlugs() {
	const { entries, cacheHint } = await getEmDashCollection("posts", {
		limit: 100,
	});
	return { slugs: new Set(entries.map((post) => post.id)), cacheHint };
}
