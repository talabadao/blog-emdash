import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { formsPlugin } from "@emdash-cms/plugin-forms";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import resend from "emdash-plugin-resend";
import { tinNewsletterPlugin } from "./src/plugins/newsletter/descriptor";

// Fonts are self-hosted (Kevin Sans, see public/fonts/) or pulled via a
// plain Google Fonts @import (Playpen Sans, IBM Plex Mono) in
// src/styles/theme.css — Looseleaf Stationery Desk theme.
export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto" }),
			storage: r2({ binding: "MEDIA" }),
			// Trusted (non-sandboxed) plugins — "standard" format plugins run cleanly
			// in-process via adaptSandboxEntry without needing a paid sandboxRunner.
			plugins: [formsPlugin(), resend(), tinNewsletterPlugin()],
			// Marketplace (browsing/installing plugins from the admin UI) requires a
			// sandboxRunner, which needs Cloudflare's Worker Loader — a paid-plan-only
			// binding. Disabled so the site fits the Free plan. Currently-used plugins
			// (forms) are unaffected; this only turns off installing NEW plugins from
			// the marketplace via /_emdash/admin.
		}),
	],
	devToolbar: { enabled: false },
});
