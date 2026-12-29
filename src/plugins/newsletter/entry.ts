import { definePlugin } from "emdash";
import type { PluginContext } from "emdash";

const OWNER_EMAIL = "tinledoihoa@gmail.com";
const SITE_ORIGIN = "https://tinlehoang.info.vn";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SubscriberRecord {
	email: string;
	name: string;
	source: string;
	status: "active" | "unsubscribed";
	token: string;
	createdAt: string;
	updatedAt: string;
}

interface InquiryRecord {
	name: string;
	email: string;
	phone: string;
	company: string;
	goal: string;
	message: string;
	source: string;
	status: "new" | "read";
	createdAt: string;
}

function emailToStorageId(email: string): string {
	return (
		"sub_" +
		email
			.trim()
			.toLowerCase()
			.replace(/[^a-z0-9]/g, "_")
			.slice(0, 90)
	);
}

function unwrapRecord<T>(raw: unknown): T | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const obj = raw as Record<string, unknown>;
	if (obj.data && typeof obj.data === "object") {
		return obj.data as unknown as T;
	}
	return obj as unknown as T;
}

function escapeHtml(raw: string): string {
	return raw
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}

async function notifyOwner(
	ctx: PluginContext,
	subject: string,
	plainLines: string[],
	formFields: Record<string, string>,
): Promise<void> {
	let deliveredViaPipeline = false;

	if (ctx.email) {
		try {
			await ctx.email.send({
				to: OWNER_EMAIL,
				subject,
				text: plainLines.join("\n"),
			});
			deliveredViaPipeline = true;
		} catch (err) {
			ctx.log.warn("Owner email via EmDash pipeline skipped, trying FormSubmit fallback", {
				error: err instanceof Error ? err.message : String(err),
			});
		}
	}

	if (!deliveredViaPipeline && ctx.http) {
		try {
			const res = await ctx.http.fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify({
					_subject: subject,
					_template: "table",
					_captcha: "false",
					...formFields,
				}),
			});
			if (!res.ok) {
				ctx.log.warn("FormSubmit fallback was rejected", { status: res.status });
			}
		} catch (err) {
			ctx.log.warn("FormSubmit fallback request did not complete", {
				error: err instanceof Error ? err.message : String(err),
			});
		}
	}
}

async function broadcastNewPostIfNeeded(
	content: Record<string, unknown>,
	collection: string,
	ctx: PluginContext,
): Promise<void> {
	if (collection !== "posts") return;

	const status = typeof content.status === "string" ? content.status : "published";
	if (status !== "published") return;

	const dataObj =
		content.data && typeof content.data === "object"
			? (content.data as Record<string, unknown>)
			: content;

	const slug =
		(typeof content.slug === "string" && content.slug) ||
		(typeof dataObj.slug === "string" && dataObj.slug) ||
		"";
	const postId =
		(typeof content.id === "string" && content.id) ||
		(typeof dataObj.id === "string" && dataObj.id) ||
		slug;

	if (!postId || !slug) return;

	const notifiedKey = `notified:post:${postId}`;
	const alreadySent = await ctx.kv.get<string>(notifiedKey);
	if (alreadySent) return;

	if (!ctx.email) {
		ctx.log.info(
			"Skipping subscriber broadcast: configure Resend in EmDash Admin -> Plugins -> Resend to enable automatic post alerts.",
			{ slug },
		);
		return;
	}

	const subscribersCollection = ctx.storage.subscribers;
	if (!subscribersCollection) return;

	const result = await subscribersCollection.query({
		where: { status: "active" },
		limit: 500,
	});

	if (!result.items.length) {
		await ctx.kv.set(notifiedKey, new Date().toISOString());
		return;
	}

	const title =
		(typeof dataObj.title === "string" && dataObj.title.trim()) ||
		(typeof content.title === "string" && content.title.trim()) ||
		"New Essay on Tin Le Hoang Blog";
	const excerpt =
		(typeof dataObj.excerpt === "string" && dataObj.excerpt.trim()) ||
		(typeof content.excerpt === "string" && content.excerpt.trim()) ||
		"A new field note on Technical SEO, AI Search R&D, and Agentic SEO has just been published.";

	const postUrl = `${SITE_ORIGIN}/posts/${encodeURIComponent(slug)}`;
	let sentCount = 0;

	for (const item of result.items) {
		const sub = item.data as unknown as SubscriberRecord;
		if (!sub?.email || sub.status !== "active") continue;

		const greeting = sub.name ? `Hi ${escapeHtml(sub.name)},` : "Hi there,";
		const unsubUrl = `${SITE_ORIGIN}/unsubscribe?email=${encodeURIComponent(
			sub.email,
		)}&token=${encodeURIComponent(sub.token || "")}`;

		const textBody = [
			sub.name ? `Hi ${sub.name},` : "Hi there,",
			"",
			`Tin Le Hoang just published a new article:`,
			"",
			title,
			excerpt,
			"",
			`Read the full essay: ${postUrl}`,
			"",
			"---",
			`Tin Le Hoang — Senior SEO & GEO Specialist (${SITE_ORIGIN})`,
			`Unsubscribe anytime: ${unsubUrl}`,
		].join("\n");

		const htmlBody = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 580px; margin: 0 auto; padding: 28px 24px; background: #fbf8f1; border: 2px solid #2a2420; border-radius: 8px; color: #2a2420;">
  <p style="font-family: monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #2c4f9e; margin: 0 0 12px;">TIN LE HOANG · NEW FIELD NOTE</p>
  <p style="font-size: 16px; line-height: 1.55; margin: 0 0 14px;">${greeting}</p>
  <h1 style="font-size: 22px; line-height: 1.25; margin: 0 0 12px; color: #2a2420;">${escapeHtml(title)}</h1>
  <p style="font-size: 15px; line-height: 1.6; color: #433b35; margin: 0 0 22px;">${escapeHtml(excerpt)}</p>
  <p style="margin: 0 0 26px;">
    <a href="${postUrl}" style="display: inline-block; padding: 11px 20px; background: #df6b3c; color: #231d19; font-weight: 700; text-decoration: none; border: 2px solid #2a2420; border-radius: 6px;">Read Full Essay &rarr;</a>
  </p>
  <hr style="border: none; border-top: 1px dashed #8e887f; margin: 20px 0;" />
  <p style="font-size: 12px; color: #57524b; margin: 0;">
    You received this because you subscribed on <a href="${SITE_ORIGIN}" style="color: #2c4f9e;">tinlehoang.info.vn</a>.
    <a href="${unsubUrl}" style="color: #2c4f9e; margin-left: 6px;">Unsubscribe</a>
  </p>
</div>`.trim();

		try {
			await ctx.email.send({
				to: sub.email,
				subject: `New Post: ${title} — Tin Le Hoang`,
				text: textBody,
				html: htmlBody,
			});
			sentCount += 1;
		} catch (err) {
			ctx.log.error("Failed to send newsletter issue to subscriber", {
				email: sub.email,
				error: err instanceof Error ? err.message : String(err),
			});
		}
	}

	if (sentCount > 0) {
		await ctx.kv.set(notifiedKey, new Date().toISOString());
		ctx.log.info("Broadcasted new post to newsletter subscribers", {
			slug,
			sentCount,
		});
	}
}

export default definePlugin({
	hooks: {
		"content:afterPublish": {
			errorPolicy: "continue",
			timeout: 15000,
			handler: async (event: any, ctx: PluginContext) => {
				await broadcastNewPostIfNeeded(
					(event?.content ?? {}) as Record<string, unknown>,
					String(event?.collection ?? ""),
					ctx,
				);
			},
		},
		"content:afterSave": {
			errorPolicy: "continue",
			timeout: 15000,
			handler: async (event: any, ctx: PluginContext) => {
				const content = (event?.content ?? {}) as Record<string, unknown>;
				if (content.status === "published") {
					await broadcastNewPostIfNeeded(
						content,
						String(event?.collection ?? ""),
						ctx,
					);
				}
			},
		},
	},

	routes: {
		subscribe: {
			public: true,
			handler: async (routeCtx: any, ctx: PluginContext) => {
				const input = (routeCtx?.input ?? {}) as Record<string, unknown>;
				const hp = typeof input._hp === "string" ? input._hp.trim() : "";
				if (hp) {
					return { success: true, message: "Subscribed." };
				}

				const rawEmail = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
				const rawName = typeof input.name === "string" ? input.name.trim().slice(0, 80) : "";
				const source =
					typeof input.source === "string" && input.source.trim()
						? input.source.trim().slice(0, 60)
						: "website";

				if (!rawEmail || !EMAIL_RE.test(rawEmail)) {
					return {
						success: false,
						error: "Please enter a valid email address.",
					};
				}

				const subscribers = ctx.storage.subscribers;
				const id = emailToStorageId(rawEmail);
				const existing = await subscribers.get(id);
				const now = new Date().toISOString();
				const existingData = unwrapRecord<SubscriberRecord>(existing);

				const token = existingData?.token || crypto.randomUUID();
				const wasAlreadyActive = existingData?.status === "active";

				const record: SubscriberRecord = {
					email: rawEmail,
					name: rawName || existingData?.name || "",
					source,
					status: "active",
					token,
					createdAt: existingData?.createdAt || now,
					updatedAt: now,
				};

				await subscribers.put(id, record as unknown as Record<string, unknown>);

				if (!wasAlreadyActive) {
					await notifyOwner(
						ctx,
						`New Newsletter Subscriber: ${rawEmail} — Tin Le Hoang Blog`,
						[
							"New Newsletter Subscriber on tinlehoang.info.vn",
							"--------------------------------------------------",
							`Email: ${rawEmail}`,
							`Name: ${record.name || "Not provided"}`,
							`Source Page: ${source}`,
							`Subscribed At: ${now}`,
						],
						{
							Subscriber_Email: rawEmail,
							Name: record.name || "—",
							Source: source,
							Subscribed_At: now,
						},
					);
				}

				return {
					success: true,
					alreadySubscribed: wasAlreadyActive,
					message: wasAlreadyActive
						? "You are already on the list. Stay tuned for new SEO & GEO field notes."
						: "Subscribed. You will get an email whenever new posts, projects, or tools go live.",
				};
			},
		},

		unsubscribe: {
			public: true,
			handler: async (routeCtx: any, ctx: PluginContext) => {
				const input = (routeCtx?.input ?? {}) as Record<string, unknown>;
				const rawEmail = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
				const token = typeof input.token === "string" ? input.token.trim() : "";

				if (!rawEmail || !EMAIL_RE.test(rawEmail)) {
					return { success: false, error: "Invalid email address." };
				}

				const subscribers = ctx.storage.subscribers;
				const id = emailToStorageId(rawEmail);
				const existing = await subscribers.get(id);
				const data = unwrapRecord<SubscriberRecord>(existing);
				if (!existing || !data) {
					return { success: true, message: "This address is already unsubscribed." };
				}

				if (data.token && token && data.token !== token) {
					return { success: false, error: "Invalid unsubscribe token." };
				}

				await subscribers.put(id, {
					...data,
					status: "unsubscribed",
					updatedAt: new Date().toISOString(),
				} as unknown as Record<string, unknown>);

				return {
					success: true,
					message: "You have been unsubscribed from Tin Le Hoang's newsletter.",
				};
			},
		},

		inquiry: {
			public: true,
			handler: async (routeCtx: any, ctx: PluginContext) => {
				const input = (routeCtx?.input ?? {}) as Record<string, unknown>;
				const hp = typeof input._hp === "string" ? input._hp.trim() : "";
				if (hp) {
					return { success: true, message: "Message received." };
				}

				const name = typeof input.name === "string" ? input.name.trim().slice(0, 120) : "";
				const email = typeof input.email === "string" ? input.email.trim().slice(0, 160) : "";
				const phone = typeof input.phone === "string" ? input.phone.trim().slice(0, 60) : "";
				const company = typeof input.company === "string" ? input.company.trim().slice(0, 160) : "";
				const goal = typeof input.goal === "string" ? input.goal.trim().slice(0, 140) : "";
				const message = typeof input.message === "string" ? input.message.trim().slice(0, 4000) : "";
				const source = typeof input.source === "string" ? input.source.trim().slice(0, 60) : "contact";

				if (!name || !email || !EMAIL_RE.test(email) || !message) {
					return {
						success: false,
						error: "Please fill in your name, a valid email address, and your message.",
					};
				}

				const now = new Date().toISOString();
				const id = `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

				const record: InquiryRecord = {
					name,
					email,
					phone,
					company,
					goal,
					message,
					source,
					status: "new",
					createdAt: now,
				};

				await ctx.storage.inquiries.put(id, record as unknown as Record<string, unknown>);

				await notifyOwner(
					ctx,
					`New Inquiry from ${name} (${goal || "General"}) — Tin Le Hoang`,
					[
						"New Website Inquiry Saved in EmDash Admin",
						"--------------------------------------------------",
						`Name: ${name}`,
						`Email: ${email}`,
						`Phone: ${phone || "Not provided"}`,
						`Website / Brand: ${company || "Not provided"}`,
						`Topic: ${goal || "General"}`,
						`Source Page: ${source}`,
						`Submitted At: ${now}`,
						"",
						"Message:",
						message,
					],
					{
						Name: name,
						Email: email,
						Phone: phone || "—",
						Website_or_Brand: company || "—",
						Topic: goal || "General",
						Source: source,
						Message: message,
					},
				);

				return {
					success: true,
					id,
					message: "Thank you! Your message has been sent.",
				};
			},
		},

		admin: {
			handler: async (routeCtx: any, ctx: PluginContext) => {
				const interaction = (routeCtx?.input ?? {}) as {
					type?: string;
					page?: string;
				};

				if (interaction.page === "/inquiries") {
					const list = await ctx.storage.inquiries.query({
						orderBy: { createdAt: "desc" },
						limit: 100,
					});
					const total = await ctx.storage.inquiries.count({});

					return {
						blocks: [
							{ type: "header", text: "Website Inquiries (Get in Touch)" },
							{
								type: "stats",
								stats: [{ label: "Total Inquiries", value: String(total) }],
							},
							{
								type: "section",
								text: "Every message submitted via the Homepage or Contact page is stored here in Cloudflare D1 and forwarded immediately to tinledoihoa@gmail.com.",
							},
							{
								type: "table",
								columns: [
									{ key: "name", label: "Name" },
									{ key: "email", label: "Email" },
									{ key: "topic", label: "Topic" },
									{ key: "message", label: "Message" },
									{ key: "date", label: "Date" },
								],
								rows: list.items.map((item) => {
									const d = item.data as unknown as InquiryRecord;
									return {
										name: d.name || "—",
										email: d.email || "—",
										topic: d.goal || d.source || "General",
										message:
											d.message && d.message.length > 90
												? `${d.message.slice(0, 90)}...`
												: d.message || "—",
										date: d.createdAt ? d.createdAt.slice(0, 10) : "—",
									};
								}),
							},
						],
					};
				}

				const subs = await ctx.storage.subscribers.query({
					orderBy: { createdAt: "desc" },
					limit: 100,
				});
				const activeCount = await ctx.storage.subscribers.count({ status: "active" });
				const unsubCount = await ctx.storage.subscribers.count({ status: "unsubscribed" });

				return {
					blocks: [
						{ type: "header", text: "Newsletter Subscribers & Auto-Dispatch" },
						{
							type: "stats",
							stats: [
								{ label: "Active Subscribers", value: String(activeCount) },
								{ label: "Unsubscribed", value: String(unsubCount) },
							],
						},
						{
							type: "section",
							text: "Subscribers are stored directly in your website database. When you publish a new Blog post, this plugin automatically emails active subscribers via EmDash's Resend provider (configure your Resend API Key + From Address in Plugins -> Resend, and select Resend under Settings -> Email).",
						},
						{
							type: "table",
							columns: [
								{ key: "email", label: "Email" },
								{ key: "name", label: "Name" },
								{ key: "source", label: "Source" },
								{ key: "status", label: "Status" },
								{ key: "date", label: "Subscribed" },
							],
							rows: subs.items.map((item) => {
								const d = item.data as unknown as SubscriberRecord;
								return {
									email: d.email || "—",
									name: d.name || "—",
									source: d.source || "website",
									status: d.status || "active",
									date: d.createdAt ? d.createdAt.slice(0, 10) : "—",
								};
							}),
						},
					],
				};
			},
		},
	},
});
