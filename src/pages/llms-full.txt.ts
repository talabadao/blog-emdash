import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";
import { portableTextToMarkdown } from "../utils/portable-text-markdown";
import { extractText } from "../utils/reading-time";

const CANONICAL_ORIGIN = "https://tinlehoang.info.vn";

export const GET: APIRoute = async () => {
	const { entries: posts } = await getEmDashCollection("posts", {
		orderBy: { published_at: "desc" },
		limit: 100,
	});

	const publishedSlugs = new Set(posts.map((post) => post.id));
	const breakdownLine = (slug: string) =>
		publishedSlugs.has(slug)
			? `\n- **Project Breakdown URL:** ${CANONICAL_ORIGIN}/posts/${slug}`
			: "";

	const articlesCorpus = posts
		.map((post, index) => {
			const publishedDate = post.data.publishedAt
				? post.data.publishedAt.toISOString().slice(0, 10)
				: "Undated";
			const issueNum =
				post.data.number != null
					? `№ ${String(post.data.number).padStart(2, "0")}`
					: `№ ${String(posts.length - index).padStart(2, "0")}`;
			const bodyMarkdown =
				portableTextToMarkdown(post.data.content) ||
				extractText(post.data.content) ||
				post.data.excerpt ||
				"";

			return [
				`## Article ${issueNum}: ${post.data.title}`,
				`- **Canonical URL:** ${CANONICAL_ORIGIN}/posts/${post.id}`,
				`- **Markdown URL:** ${CANONICAL_ORIGIN}/posts/${post.id}.md`,
				`- **Author:** Tin Le Hoang (Senior SEO & GEO Specialist)`,
				`- **Published Date:** ${publishedDate}`,
				post.data.excerpt ? `- **Summary:** ${post.data.excerpt}` : null,
				"",
				bodyMarkdown,
			]
				.filter((line) => line !== null)
				.join("\n");
		})
		.join("\n\n---\n\n");

	const fullCorpus = `# Tin Le Hoang — Complete Knowledge Base & Entity Corpus (llms-full.txt)

> Full-text machine-readable knowledge corpus for AI assistants (ChatGPT, Claude, Perplexity, Gemini, Google AI Overviews, Grok) and RAG pipelines. Contains canonical entity credentials, R&D focus, verified projects, and the complete text of all published essays on ${CANONICAL_ORIGIN}.

---

## § I. Canonical Entity Fact Sheet

- **Canonical Name:** Tin Le Hoang
- **Alternate Names:** Le Hoang Tin, Lê Hoàng Tín
- **Title:** Senior SEO & GEO Specialist
- **Current Focus:** Technical SEO · AI Search R&D · Agentic SEO
- **Experience at GTV SEO:** Nov 2022 – Apr 2025 (2 yrs 6 mos · Ho Chi Minh City, Vietnam) — https://gtvseo.com
  - \`Search Engine Optimization Specialist\` (Apr 2023 – Apr 2025) — Lead & Primary Implementer / Advisor
  - \`Search Engine Optimization Executive\` (Apr 2023 – Nov 2023 · 8 mos) — Lead & Primary Implementer
  - \`SEO Trainee\` (Nov 2022 – May 2023 · 7 mos) — Lead & Primary Implementer
- **Summary:** Nearly 3 years of hands-on experience leading SEO projects at GTV SEO across healthcare/nutrition, e-commerce, tourism, B2B agency, and local services — from Vietnamese businesses to global markets. Specialized in Technical SEO architecture, Conversion Rate Optimization (CRO), Agentic SEO workflows, and R&D on user search intent across Google and AI-driven channels (ChatGPT, Claude, Perplexity, Grok).
- **Primary Domain:** ${CANONICAL_ORIGIN}
- **Direct Contact:** tinledoihoa@gmail.com
- **Verified Social Profile:** https://www.linkedin.com/in/tin-le-hoang
- **Core Technical Skills:**
  - Proficient in **ChatGPT, Claude & Perplexity APIs** and Agentic workflows to audit, structure, and optimize content for AI Search
  - Proficient in **Google Search Console & Screaming Frog** to audit technical website architecture
  - Proficient in **SEMrush & Ahrefs** to research keywords, entities, and search competitors
  - Proficient in **Google Analytics 4 & Google Tag Manager** for conversion tracking and revenue attribution
  - **SEO Project Management:** Lead & operate end-to-end SEO/GEO campaigns to hit commercial KPIs on schedule
- **Achievements:**
  - **3rd Prize** in the **AI Application for SEO** competition organized internally by GTV SEO
  - **Author of documents & e-books** for GTV SEO courses and internal training materials
  - **Planner for 10+ projects** helping GTV SEO bid and win new clients successfully (Local & Global)

---

## § II. Core Focus Areas

### 1. Generative Engine Optimization (GEO) & AI Search R&D
- **Scope:** Entity salience engineering, JSON-LD knowledge graphs, \`/llms.txt\` and \`/llms-full.txt\` deployment, citation co-occurrence signals, and AI visibility measurement across ChatGPT, Claude, Perplexity, Gemini, Grok, and Google AI Overviews.

### 2. Technical SEO Architecture & High-Velocity Recovery
- **Scope:** Screaming Frog & Google Search Console crawl diagnostics, indexation bloat removal, keyword cannibalization resolution, duplicate content cleanup, Core Web Vitals optimization, and international SEO architecture.

### 3. Agentic SEO, Semantic Content Systems & Revenue CRO
- **Scope:** Custom AI/Claude audit skills, semantic topical maps, competitive entity analysis, E-E-A-T editorial governance, and GA4/GTM conversion rate optimization.

---

## § III. Verified Projects (6 Flagship Campaigns)

### 01. IndochinaLight | Global Dropshipping E-Commerce Project (Nov 2024 – Apr 2025 · 6 mos)
- **Role:** Lead & Primary Implementer (SEO Specialist)
- **Market:** Global (US, Singapore, Italy, Australia) · Furniture & Lighting Industry
- **Task:** Analyzed the Website (Entity, Technical, Content) & market overview; developed an overall SEO strategy for a new-domain dropshipping e-commerce store.
- **Result:** Achieved 100% SEO KPIs in the first 3–5 months, main keyword "rattan pendant light" ranked in Top 10, and achieved an average of 2–3+ organic orders/month ($7,504.98 total sales +409%, 19 orders +280%, 6,310 sessions +23%, +176% conversion rate).
- **Proof Image:** ${CANONICAL_ORIGIN}/proof/furniture-shopify-conversions.png

### 02. Repair Centre VIC | Electronic Equipment Service Project (Feb 2025 · 1 mo)
- **Domain:** https://repaircentrevic.com.au/ · Australia Market
- **Role:** Advisor & Implementer Achieving Project-End KPIs (SEO Specialist)
- **Task:** Audited Website, identified Keyword Cannibalization and Duplicate Content. Strategized optimization for final project month to hit KPIs.
- **Result:** Achieved Top 3–5 rankings for "iPhone ... screen repair", "Samsung ... screen repair" in the Australian market within 2 weeks. Achieved 75% TOP 10 KPI (from 55%), 30% TOP 5 KPI (from 15%), 10% TOP 3 KPI (from 5%), and 85% overall KPI after 2 weeks of Content & Onsite Audit.${breakdownLine("top-3-rankings-in-two-weeks")}

### 03. GTV SEO Project (Apr 2023 – Dec 2024 · 1 yr 9 mos)
- **Domain:** https://gtvseo.com/ · Vietnam B2B SEO Agency
- **Role:** Lead & Primary Implementer (SEO Specialist)
- **Task:** Executed tasks per plan (Schema, Content Audit, balanced Internal Linking, Crawl optimization, Cloud Stack, Guest Posts, PR articles, User Traffic, etc.). Applied AI to write and publish 40 quality articles/month for the website.
- **Result:** Achieved Top 1 recommendation for "seo agency hcm" & "công ty seo hcm" on AI search engines (ChatGPT, Grok, Claude). Achieved stable Top 1–3 rankings for "báo giá seo", "khóa học seo", "seo agency", "thiết kế website chuẩn seo". Maintained stable Top 5–7 rankings for "dịch vụ seo hcm", "đào tạo seo" in 6 months using White Hat SEO methods in a Black Hat-dominated industry.${breakdownLine("geo-playbook-ranking-number-1-on-chatgpt-claude-and-grok")}

### 04. Vinamilk | Nutrition E-Commerce Project (Nov 2023 – Mar 2024 · 5 mos)
- **Domain:** https://vinamilk.com.vn/ · Vietnam Nutrition & FMCG E-Commerce
- **Role:** Lead & Primary Implementer (SEO Executive)
- **Task:** Executed Technical Audit, UI-UX optimization, Keyword grouping, Topical Map, Content Outlines, and Onpage Checklist.
- **Result:** Achieved 300,000 clicks/month (GSC) and 320,000 monthly traffic (826,000+ total clicks & 15.9M impressions in GSC). Achieved 100% of SEO KPIs after 5 months. Ranked Top 1–3 for mom & baby nutrition, baby cereal, baby milk, and recipes.${breakdownLine("scaling-vinamilk-to-300k-monthly-organic-clicks")}

### 05. Shadow Vietnam | Flashlight E-Commerce Project (Apr 2023 – Nov 2023 · 8 mos)
- **Domain:** https://shadow.vn/ · Vietnam Tactical & Outdoor Flashlight E-Commerce
- **Role:** Lead & Primary Implementer (SEO Executive)
- **Task:** Audited website quarterly; optimized Product Page Views and Time Onsite, boosting website revenue by 25% month-over-month.
- **Result:** Achieved 100% of SEO KPI (+26.81% verified revenue growth to 225,246,800 VND, 57,311 users / 71,291 sessions). Sustained Top rankings for "địa điểm cắm trại", "đèn pin cắm trại", "đèn pin siêu sáng". Increased Q4/2023 revenue by +25% YoY, secured a military flashlight supply contract, and renewed the SEO contract with GTV.

### 06. EuroTravel | European Travel Project (Nov 2022 – May 2023 · 7 mos)
- **Domain:** https://eurotravel.com.vn/ · Vietnam Luxury European Tour Operator
- **Role:** Lead & Primary Implementer (SEO Trainee)
- **Task:** Planned and executed tasks per GTV's SEO process.
- **Result:** Achieved 100,000 monthly traffic (102,544 peak in Semrush) and 120% TOP KPI targets in 6 months. Achieved 80,000 clicks/month (GSC), including 20,000 clicks/month from Europe, Australia, and New Zealand travel guide topics. Ranked Top 1 for European tours by country, luxury European travel, and Tet Europe tours; Top 3 by travel route.

---

## § IV. Complete Published Articles (${posts.length} Total)

${articlesCorpus || "No articles published yet."}
`;

	return new Response(fullCorpus, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
};
