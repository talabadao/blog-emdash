import type { PortableTextBlock } from "emdash";
import { extractText } from "./reading-time";

type PortableTextSpan = {
	_type?: string;
	text?: string;
	marks?: string[];
};

type PortableTextRichBlock = PortableTextBlock & {
	_type: string;
	style?: string;
	listItem?: string;
	children?: PortableTextSpan[];
};

function renderSpanText(span: PortableTextSpan): string {
	const raw = typeof span.text === "string" ? span.text : "";
	if (!raw) return "";
	const marks = Array.isArray(span.marks) ? span.marks : [];
	let formatted = raw;
	if (marks.includes("code")) {
		formatted = `\`${formatted}\``;
	}
	if (marks.includes("strong")) {
		formatted = `**${formatted}**`;
	}
	if (marks.includes("em")) {
		formatted = `*${formatted}*`;
	}
	return formatted;
}

export function portableTextToMarkdown(
	blocks: PortableTextBlock[] | undefined,
): string {
	if (!blocks || !Array.isArray(blocks) || blocks.length === 0) {
		return "";
	}

	const lines: string[] = [];

	for (const rawBlock of blocks) {
		const block = rawBlock as PortableTextRichBlock;
		if (block._type !== "block" || !Array.isArray(block.children)) {
			continue;
		}

		const text = block.children
			.filter((child) => child && typeof child.text === "string")
			.map(renderSpanText)
			.join("")
			.trim();

		if (!text) continue;

		if (block.listItem === "bullet") {
			lines.push(`- ${text}`);
			continue;
		}
		if (block.listItem === "number") {
			lines.push(`1. ${text}`);
			continue;
		}

		switch (block.style) {
			case "h1":
				lines.push(`## ${text}`);
				break;
			case "h2":
				lines.push(`## ${text}`);
				break;
			case "h3":
				lines.push(`### ${text}`);
				break;
			case "h4":
				lines.push(`#### ${text}`);
				break;
			case "blockquote":
				lines.push(`> ${text}`);
				break;
			default:
				lines.push(text);
				break;
		}
	}

	if (lines.length === 0) {
		return extractText(blocks);
	}

	return lines.join("\n\n");
}
