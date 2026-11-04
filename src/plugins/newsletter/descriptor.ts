import { fileURLToPath } from "node:url";
import type { PluginDescriptor } from "emdash";

const entryPath = fileURLToPath(new URL("./entry.ts", import.meta.url)).replace(
	/\\/g,
	"/",
);

export function tinNewsletterPlugin(): PluginDescriptor {
	return {
		id: "tin-newsletter",
		version: "1.0.0",
		format: "standard",
		entrypoint: entryPath,
		options: {},
		capabilities: ["content:read", "email:send", "network:request"],
		allowedHosts: ["formsubmit.co", "api.resend.com"],
		storage: {
			subscribers: {
				indexes: ["status", "createdAt"],
				uniqueIndexes: ["email"],
			},
			inquiries: {
				indexes: ["status", "createdAt"],
			},
		},
		adminPages: [
			{ path: "/subscribers", label: "Newsletter", icon: "email" },
			{ path: "/inquiries", label: "Inquiries", icon: "inbox" },
		],
	};
}
