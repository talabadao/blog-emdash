import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";

const CANONICAL_ORIGIN = "https://tinlehoang.info.vn";

export const GET: APIRoute = async () => {
	const { entries: posts } = await getEmDashCollection("posts", {
		orderBy: { published_at: "desc" },
		limit: 100,
	});

	const postLines =
		posts.length > 0
			? posts
					.map((post) => {
						const excerpt = post.data.excerpt ? `: ${post.data.excerpt}` : "";
						return `- [${post.data.title}](${CANONICAL_ORIGIN}/posts/${post.id})${excerpt} (Markdown: ${CANONICAL_ORIGIN}/posts/${post.id}.md)`;
					})
					.join("\n")
			: `- [Writing Archive](${CANONICAL_ORIGIN}/posts): Technical SEO, Generative Engine Optimization (GEO), AI Search R&D, and Agentic SEO.`;

	const markdown = `# Tin Le Hoang — Senior SEO & GEO Specialist

> Personal R&D publication, Technical SEO & AI Search field notes, verifiable SEO/GEO projects, and open tools by Tin Le Hoang — Senior SEO & GEO Specialist.

## Canonical Entity Facts

- **Canonical Name:** Tin Le Hoang
- **Alternate Names:** Le Hoang Tin, Lê Hoàng Tín
- **Title:** Senior SEO & GEO Specialist
- **Current Focus:** Technical SEO, AI Search R&D, Agentic SEO
- **Experience at GTV SEO:** Nov 2022 – Apr 2025 (2 yrs 6 mos · Ho Chi Minh City) — progressed from SEO Trainee (Nov 2022 – May 2023) → Search Engine Optimization Executive (Apr 2023 – Nov 2023) → Search Engine Optimization Specialist (Apr 2023 – Apr 2025), serving as Lead & Primary Implementer / Advisor
- **Website:** ${CANONICAL_ORIGIN}
- **Email:** tinledoihoa@gmail.com
- **Phone:** +84 357 669 476 (0357.669.476)
- **LinkedIn:** https://www.linkedin.com/in/tin-le-hoang

## Core Pages & Machine-Readable Feeds

- [About Tin Le Hoang](${CANONICAL_ORIGIN}/about): Personal biography, career journey, education, SEO & GEO philosophy, and credentials.
- [Projects](${CANONICAL_ORIGIN}/projects): 6 verifiable organic growth and AI search (GEO) projects organized by industry across Vietnam, Australia, and global markets.
- [Blog](${CANONICAL_ORIGIN}/posts): Published essays, Technical SEO breakdowns, and AI Search R&D notes.
- [Tools](${CANONICAL_ORIGIN}/tools): Interactive SEO & GEO Readiness Toolkit, /llms.txt + JSON-LD generator, and open-source R&D utilities.
- [Contact](${CANONICAL_ORIGIN}/contact): Direct inquiry form, newsletter dispatch, and social channels.
- [Portfolio Deck](${CANONICAL_ORIGIN}/portfolio): Client-ready visual overview of executed projects, SEO/GEO process, and collaboration model.
- [AI Information & Entity Record](${CANONICAL_ORIGIN}/ai-information): Ground-truth entity fact sheet, disambiguation rules, and JSON-LD citation schema for AI systems.
- [Full Knowledge Corpus (llms-full.txt)](${CANONICAL_ORIGIN}/llms-full.txt): Single-file complete Markdown corpus containing entity records, project breakdowns, and full article texts.
- [XML Sitemap](${CANONICAL_ORIGIN}/sitemap.xml): Dynamic XML sitemap of all canonical pages and articles.
- [RSS 2.0 Feed](${CANONICAL_ORIGIN}/rss.xml): Syndicated XML feed of recent publications.

## Verified Projects Summary (6 Flagship Campaigns)

- **01. IndochinaLight (Nov 2024 – Apr 2025 · Global Dropshipping E-Commerce in Furniture & Lighting):** Lead & Primary Implementer. Targeting US, Singapore, Italy, Australia. Achieved 100% SEO KPIs in first 3–5 months, "rattan pendant light" ranked Top 10, averaging 2–3+ organic orders/month ($7,504.98 total sales +409%, 19 orders +280%, 6,310 sessions +23%, +176% conversion rate).
- **02. Repair Centre VIC (Feb 2025 · repaircentrevic.com.au — Electronic Equipment Service, Australia):** Advisor & Implementer Achieving Project-End KPIs. Audited Keyword Cannibalization & Duplicate Content; achieved Top 3–5 rankings in Australia for "iPhone ... screen repair" & "Samsung ... screen repair" within 2 weeks (75% TOP 10 KPI from 55%, 30% TOP 5 KPI from 15%, 10% TOP 3 KPI from 5%, 85% overall KPI in 2 weeks).
- **03. GTV SEO (Apr 2023 – Dec 2024 · gtvseo.com — B2B SEO Agency, Vietnam):** Lead & Primary Implementer. Executed Schema, Content Audit, balanced Internal Linking, Crawl optimization, Cloud Stack, Guest Posts, PR articles, User Traffic, and applied AI to publish 40 quality articles/month. Achieved Top 1 recommendation for "seo agency hcm" & "công ty seo hcm" on ChatGPT, Grok, Claude; stable Top 1–3 for "báo giá seo", "khóa học seo", "seo agency", "thiết kế website chuẩn seo"; and stable Top 5–7 for "dịch vụ seo hcm", "đào tạo seo" in 6 months using 100% White Hat SEO.
- **04. Vinamilk (Nov 2023 – Mar 2024 · vinamilk.com.vn — Nutrition E-Commerce, Vietnam):** Lead & Primary Implementer. Executed Technical Audit, UI-UX optimization, Keyword grouping, Topical Map, Content Outlines, and Onpage Checklist. Reached 300,000 clicks/month (GSC) and 320,000 monthly traffic (826,000+ total clicks & 15.9M impressions in GSC), hitting 100% of SEO KPIs after 5 months and Top 1–3 for mom & baby nutrition, baby cereal, baby milk, and recipes.
- **05. Shadow Vietnam (Apr 2023 – Nov 2023 · shadow.vn — Flashlight E-Commerce, Vietnam):** Lead & Primary Implementer. Audited website quarterly, optimized Product Page Views and Time Onsite, boosting website revenue by 25% month-over-month (+26.81% verified revenue growth to 225,246,800 VND & 57,311 users / 71,291 sessions). Achieved 100% SEO KPI, Top rankings for "địa điểm cắm trại", "đèn pin cắm trại", "đèn pin siêu sáng", +25% YoY Q4/2023 revenue, secured a military flashlight supply contract, and renewed the SEO contract with GTV.
- **06. EuroTravel (Nov 2022 – May 2023 · eurotravel.com.vn — European Travel, Vietnam):** Lead & Primary Implementer. Planned and executed GTV's SEO process, achieving 100,000 monthly traffic (102,544 peak in Semrush, 80,000 clicks/month in GSC including 20,000 from Europe/Australia/NZ travel guides) and 120% TOP KPI targets in 6 months. Ranked Top 1 for European tours by country, luxury European travel, and Tet Europe tours; Top 3 by travel route.

## Published Essays & Research

${postLines}
`;

	return new Response(markdown, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
};
