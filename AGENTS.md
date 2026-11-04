This is an EmDash site -- a CMS built on Astro with a full admin UI.

## Commands

```bash
npx emdash dev        # Start dev server (runs migrations, seeds, generates types)
npx emdash types      # Regenerate TypeScript types from schema
npx emdash seed seed/seed.json --validate  # Validate seed file
```

The admin UI is at `http://localhost:4321/_emdash/admin`.

## Key Files

| File                     | Purpose                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `astro.config.mjs`       | Astro config with `emdash()` integration, database, and storage                    |
| `src/live.config.ts`     | EmDash loader registration (boilerplate -- don't modify)                           |
| `seed/seed.json`         | Schema definition + demo content (collections, fields, taxonomies, menus, widgets) |
| `emdash-env.d.ts`        | Generated types for collections (auto-regenerated on dev server start)             |
| `src/layouts/Base.astro` | Base layout with EmDash wiring (menus, search, page contributions)                 |
| `src/pages/`             | Astro pages -- all server-rendered                                                 |

## Skills

Agent skills are in `.agents/skills/`. Load them when working on specific tasks:

- **building-emdash-site** -- Querying content, rendering Portable Text, schema design, seed files, site features (menus, widgets, search, SEO, comments, bylines). Start here.
- **creating-plugins** -- Building EmDash plugins with hooks, storage, admin UI, API routes, and Portable Text block types.
- **emdash-cli** -- CLI commands for content management, seeding, type generation, and visual editing flow.

## Rules

- All content pages must be server-rendered (`output: "server"`). No `getStaticPaths()` for CMS content.
- Image fields are objects (`{ src, alt }`), not strings. Use `<Image image={...} />` from `"emdash/ui"`.
- `entry.id` is the slug (for URLs). `entry.data.id` is the database ULID (for API calls like `getEntryTerms`).
- Always call `Astro.cache.set(cacheHint)` on pages that query content.
- Taxonomy names in queries must match the seed's `"name"` field exactly (e.g., `"category"` not `"categories"`).

## Project Context: Tin Le Hoang (`tinlehoang.info.vn`)

- **Owner / Entity:** **Tin Le Hoang** (alternate name: Le Hoang Tin / Lê Hoàng Tín) — **Senior SEO & GEO Specialist** (`tinledoihoa@gmail.com`, Phone: `0357.669.476`, LinkedIn: `https://www.linkedin.com/in/tin-le-hoang`). Always use **`Tin Le Hoang`** consistently across all visible UI and copy.
- **Website Language:** **100% English** across all pages, UI labels, forms, and content. No emojis in UI or copy; use hand-drawn SVG icons or `→` / `↗`.
- **Navigation & Page Positioning:**
  - **Navbar (5 items):** `About` (`/about`), `Blog` (`/posts`), `Projects` (`/projects`), `Tools` (`/tools`), `Contact` (`/contact`) + `Get in Touch` CTA.
  - **`Portfolio` (`/portfolio`):** Low-profile client pitch deck — **never show in Navbar**; keep link only in the Footer (`Work` column) for sharing directly via link or PDF with prospective clients.
  - **`Projects` (`/projects`):** Public showcase of executed campaigns filterable by industry (use `"Projects"` instead of `"Case Studies"` or `"Cases"`).
- **Verified CV & Education (Ground Truth — Strictly Enforce):**
  - **Education (Show ONLY on `/about`):** Major in **International Business** | **University of Economics Ho Chi Minh City (UEH)** — **GPA: `3.27/4.0`**. *(Do not repeat UEH/GPA across Homepage, Projects, Portfolio, Tools, or Footer. Never mention FPT Polytechnic or any other university).*
  - **Current Focus (Homepage Masthead):** `TECHNICAL SEO · AI SEARCH R&D · AGENTIC SEO`.
  - **Experience at GTV SEO (`Nov 2022 – Apr 2025 · 2 yrs 6 mos`, Ho Chi Minh City):**
    - Progressed from `SEO Trainee` (`Nov 2022 – May 2023`) → `SEO Executive` (`Apr 2023 – Nov 2023`) → `Search Engine Optimization Specialist` (`Apr 2023 – Apr 2025`), serving as **Lead & Primary Implementer / Advisor** across 6 flagship campaigns:
      1. **IndochinaLight (`Nov 2024 – Apr 2025` · Global Dropshipping E-commerce in Furniture & Lighting):** Lead & Primary Implementer. Analyzed Entity, Technical, Content & market overview for a new domain targeting US, Singapore, Italy, Australia. Achieved **100% SEO KPIs in first 3–5 months**, main keyword `"rattan pendant light"` ranked **Top 10**, averaging **2–3+ organic orders/month** (`$7,504.98` total sales `+409%`, `19` orders `+280%`).
      2. **Repair Centre VIC (`Feb 2025` · `repaircentrevic.com.au` — Electronic Equipment Service, Australia):** Advisor & Implementer Achieving Project-End KPIs. Audited Keyword Cannibalization & Duplicate Content; achieved **Top 3–5 rankings** in Australia for `"iPhone ... screen repair"` & `"Samsung ... screen repair"` within **2 weeks** (**75% TOP 10 KPI** from 55%, **30% TOP 5 KPI** from 15%, **10% TOP 3 KPI** from 5%, **85% overall KPI** in 2 weeks).
      3. **GTV SEO (`Apr 2023 – Dec 2024` · `gtvseo.com` — B2B SEO Agency):** Lead & Primary Implementer. Executed Schema, Content Audit, balanced Internal Linking, Crawl optimization, Cloud Stack, Guest Posts, PR articles, User Traffic, and applied AI to publish **40 quality articles/month**. Achieved **Top 1 recommendation** for `"seo agency hcm"` & `"công ty seo hcm"` on **ChatGPT, Grok, Claude**; stable **Top 1–3** for `"báo giá seo"`, `"khóa học seo"`, `"seo agency"`, `"thiết kế website chuẩn seo"`; and stable **Top 5–7** for `"dịch vụ seo hcm"`, `"đào tạo seo"` using 100% White Hat SEO.
      4. **Vinamilk (`Nov 2023 – Mar 2024` · `vinamilk.com.vn` — Nutrition E-commerce):** Lead & Primary Implementer. Executed Technical Audit, UI/UX optimization, Keyword grouping, Topical Map, Content Outlines, and Onpage Checklist. Reached **300,000 clicks/month (GSC)** and **320,000 monthly traffic** (`826K+ total clicks` & `15.9M impressions` in GSC), hitting **100% of SEO KPIs after 5 months** and **Top 1–3** for mom & baby nutrition, baby cereal, baby milk, and recipes.
      5. **Shadow Vietnam (`Apr 2023 – Nov 2023` · Flashlight E-commerce):** Lead & Primary Implementer. Audited website quarterly, optimized Product Page Views & Time Onsite, boosting website revenue by **25%+ month-over-month** (`+26.81%` verified revenue growth, `57,311` users / `71,291` sessions). Achieved **100% SEO KPI**, sustained Top rankings for `"địa điểm cắm trại"`, `"đèn pin cắm trại"`, `"đèn pin siêu sáng"`, increased Q4/2023 revenue +25% YoY, secured a **military flashlight supply contract**, and renewed the SEO contract with GTV.
      6. **EuroTravel (`Nov 2022 – May 2023` · `eurotravel.com.vn` — European Travel):** Lead & Primary Implementer. Planned and executed GTV's SEO process, achieving **100,000+ monthly traffic** (`102,544` peak in Semrush, `80,000` clicks/month in GSC including `20,000` from Europe/Australia/NZ travel guides) and **120% TOP KPI targets in 6 months**. Ranked **Top 1** for European tours by country, luxury European travel, and Tet Europe tours; **Top 3** by travel route.
- **Aesthetic & Architecture ("Looseleaf Stationery Desk" Edition):**
  - Inspired by **Looseleaf (`https://kevintngo.github.io/looseleaf/`)** combined with verifiable SEO/GEO editorial authority (`src/styles/theme.css` is the single source of truth):
    - **Typography:** Self-hosted `Kevin Sans` (`Kevin Sans Script`, `Kevin Sans Hand`, `Kevin Sans Type` with `Playpen Sans` fallback) + `IBM Plex Mono` for metadata, dates, tally counters, and code.
    - **Stationery Stocks & Props:** Sage-celadon desk mat (`--ll-desk: #a8c8bb`, Night Desk `#1c2622` in dark mode), fountain-pen paper sheets (`--ll-paper`, `--ll-slip`), ruled index cards (`--ll-card` / `.ll-index-paper`), quad graph paper for KPIs (`--ll-graph` / `.ll-graph-paper`), legal pad (`--ll-pad`), kraft mailer (`--ll-kraft`), sticky notes (`--ll-sticky-*`), Polaroid frames (`--ll-photo`), yellow highlighter swipes (`--ll-hi`), coral marker CTAs (`--ll-marker`), and masking tape (`.ll-tape-top`).
    - **Voice & Copy Rules:** Knowledge-first R&D & practitioner tone (non-salesy, no commercial pricing tiers on Homepage). Short, declarative sentences backed by specific measured figures. Primary CTA text across the site is `"Get in Touch"`.
- **Git & Verification Workflow:**
  - Work on the `vibe-refresh` branch. **Never merge into `main`** unless explicitly instructed by the user.
  - After every sprint/change, verify with `npx astro check` and `npx emdash seed seed/seed.json --validate` (must pass with 0 errors).
