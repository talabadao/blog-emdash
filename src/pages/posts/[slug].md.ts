import type { APIRoute } from "astro";
import { getEmDashEntry, decodeSlug } from "emdash";
import { portableTextToMarkdown } from "../../utils/portable-text-markdown";

export const GET: APIRoute = async ({ params, cache }) => {
	const slug = decodeSlug(params.slug);
	if (!slug) {
		return new Response("Not Found", { status: 404 });
	}

	const { entry: post, cacheHint } = await getEmDashEntry("posts", slug);
	if (!post) {
		return new Response("Not Found", { status: 404 });
	}

	cache.set(cacheHint);

	const publishedDate = post.data.publishedAt
		? post.data.publishedAt.toISOString().slice(0, 10)
		: post.data.createdAt.toISOString().slice(0, 10);

	const canonicalUrl = `https://tinlehoang.info.vn/posts/${slug}`;
	const bodyMarkdown = portableTextToMarkdown(post.data.content);

	const lines = [
		`# ${post.data.title}`,
		"",
		`- **Author:** Tin Le Hoang (Senior SEO & GEO Specialist)`,
		`- **Published:** ${publishedDate}`,
		`- **Canonical URL:** ${canonicalUrl}`,
		...(post.data.excerpt ? ["", `> ${post.data.excerpt}`] : []),
		"",
		"---",
		"",
		bodyMarkdown,
		"",
	];

	return new Response(lines.join("\n"), {
		status: 200,
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
			"Cache-Control": "public, max-age=300, s-maxage=3600",
		},
	});
};
