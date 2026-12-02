// =============================================================================
// PRODUCT DESCRIPTION BLOCKS — the shared model, parser and serializer.
//
// A product's long description is still ONE HTML string (product.longDescription).
// Structured sections live inside it as plain semantic HTML wrapped in a marker:
//
//   <section data-bc-block="faq" data-bc-v="1"> <h2>…</h2> <details>…</details> </section>
//
// so anything that does not know the markers (an older theme, the mobile app,
// a product feed) still shows readable content, and anything that does can
// render each block as a designed section. Rich text is NOT wrapped: a
// description with no sections is byte-identical to what it was before.
//
// THIS FILE IS COPIED, NOT IMPORTED. The dashboard (app-11), the storefront
// (app-03) and the theme kits are separate repos, so each holds a
// byte-identical copy. Keep it import-free and free of TS-only runtime syntax
// (no enums, no parameter properties): app-03 runs it under `node --test` with
// type stripping. After any edit, copy it to every location and update
// `coreSha256` in fixtures.json — each repo's test compares the hash.
// =============================================================================

export const BLOCK_VERSION = 1;

export type BlockType =
	| "text"
	| "highlights"
	| "steps"
	| "comparison"
	| "faq"
	| "story"
	| "info-table"
	| "video"
	| "gallery"
	| "raw";

export const STRUCTURED_BLOCK_TYPES: BlockType[] = [
	"highlights",
	"steps",
	"comparison",
	"faq",
	"story",
	"info-table",
	"video",
	"gallery",
];

/** Icon keys a highlight can carry. Each renderer maps them to its own icons. */
export const BLOCK_ICON_KEYS = [
	"leaf",
	"shield",
	"truck",
	"star",
	"heart",
	"clock",
	"drop",
	"fire",
	"award",
	"check",
	"sun",
	"sparkle",
	"box",
	"smile",
	"thumb",
	"lock",
	"gift",
	"tag",
	"flask",
	"home",
] as const;

export interface HighlightsData {
	heading: string;
	intro: string;
	items: Array<{ icon: string; title: string; text: string }>;
}
export interface StepsData {
	heading: string;
	intro: string;
	items: Array<{ title: string; text: string }>;
	tip: string;
}
export interface ComparisonData {
	heading: string;
	intro: string;
	featureLabel: string;
	ourLabel: string;
	otherLabel: string;
	rows: Array<{ label: string; ours: string; others: string }>;
}
export interface FaqData {
	heading: string;
	items: Array<{ q: string; a: string }>;
}
export interface StoryData {
	heading: string;
	text: string;
	image: string;
	imageAlt: string;
	imageSide: "left" | "right";
}
export interface InfoTableData {
	heading: string;
	rows: Array<{ label: string; value: string }>;
}
export interface VideoData {
	heading: string;
	url: string;
	caption: string;
}
export interface GalleryData {
	heading: string;
	images: Array<{ image: string; caption: string }>;
}

export interface Block {
	/** Editor-only identity; never serialized. */
	id: string;
	type: BlockType;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	data: any;
	/** The exact source slice this block was parsed from. */
	raw?: string;
	/** Set by the editor once the block is edited; until then `raw` is emitted. */
	dirty?: boolean;
}

// ----------------------------------------------------------------------------
// small string helpers
// ----------------------------------------------------------------------------

let idSeq = 0;
export const newBlockId = (): string => `b${(++idSeq).toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export const escapeHtml = (s: string): string =>
	String(s ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

const ENTITIES: Record<string, string> = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: '"',
	apos: "'",
	nbsp: " ",
};

export const decodeEntities = (s: string): string =>
	String(s ?? "").replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
		if (e[0] === "#") {
			const code = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
			return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : m;
		}
		const hit = ENTITIES[e.toLowerCase()];
		return hit === undefined ? m : hit;
	});

/** Visible text of an HTML fragment, whitespace collapsed. */
export const textOf = (html: string): string =>
	decodeEntities(String(html ?? "").replace(/<[^>]*>/g, " "))
		.replace(/\s+/g, " ")
		.trim();

/** One line of plain text → inline HTML (newlines become <br>). */
const inlineHtml = (text: string): string =>
	escapeHtml(String(text ?? "").trim()).replace(/\r?\n/g, "<br>");

/** Inline HTML → plain text, keeping <br> as newlines. */
const inlineText = (html: string): string =>
	decodeEntities(
		String(html ?? "")
			.replace(/<br\s*\/?>/gi, "\n")
			.replace(/<[^>]*>/g, ""),
	)
		.replace(/[ \t]+\n/g, "\n")
		.replace(/[ \t]{2,}/g, " ")
		.trim();

/** Plain text (blank line = new paragraph) → <p> blocks. */
export const textToHtml = (text: string): string =>
	String(text ?? "")
		.split(/\r?\n\s*\r?\n/)
		.map((p) => p.trim())
		.filter(Boolean)
		.map((p) => `<p>${inlineHtml(p)}</p>`)
		.join("\n");

/** Block HTML → plain text with paragraphs separated by a blank line. */
export const htmlToText = (html: string): string =>
	decodeEntities(
		String(html ?? "")
			.replace(/<br\s*\/?>/gi, "\n")
			.replace(/<\/(p|div|li|h[1-6]|tr|blockquote)\s*>/gi, "\n\n")
			.replace(/<[^>]*>/g, ""),
	)
		.replace(/[ \t]+\n/g, "\n")
		.replace(/\n{3,}/g, "\n\n")
		.replace(/[ \t]{2,}/g, " ")
		.trim();

/** Value of one attribute on an opening tag (either quote style). */
const attrOf = (openTag: string, name: string): string => {
	const m = openTag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"));
	return m ? decodeEntities(m[1] ?? m[2] ?? "") : "";
};

/** Index just past the close tag matching the `<tag` opened at `from`. */
const closeOf = (html: string, tag: string, from: number): number => {
	const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
	re.lastIndex = from;
	let depth = 0;
	let m: RegExpExecArray | null;
	while ((m = re.exec(html)) !== null) {
		depth += m[1] ? -1 : 1;
		if (depth === 0) return re.lastIndex;
	}
	return html.length;
};

/** Every top-level `<tag>` in `html`: its opening tag and inner HTML. */
const elementsOf = (html: string, tag: string): Array<{ open: string; inner: string; start: number; end: number }> => {
	const out: Array<{ open: string; inner: string; start: number; end: number }> = [];
	const re = new RegExp(`<${tag}\\b[^>]*>`, "gi");
	let m: RegExpExecArray | null;
	while ((m = re.exec(html)) !== null) {
		const end = closeOf(html, tag, m.index);
		const inner = html.slice(m.index + m[0].length, end).replace(new RegExp(`</${tag}\\s*>\\s*$`, "i"), "");
		out.push({ open: m[0], inner, start: m.index, end });
		re.lastIndex = end;
	}
	return out;
};

/** "<strong>Title</strong> rest" → { title, rest } (both still HTML). */
const splitLead = (inner: string): { title: string; rest: string } => {
	const m = inner.match(/^\s*<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>\s*([\s\S]*)$/i);
	return m ? { title: m[2], rest: m[3] } : { title: "", rest: inner };
};

const safeUrl = (url: string): string => (/^https?:\/\//i.test(String(url ?? "").trim()) ? String(url).trim() : "");

// ----------------------------------------------------------------------------
// video — never trust the stored URL; rebuild the embed from a known host + id
// ----------------------------------------------------------------------------

export const videoEmbedUrl = (url: string): string | null => {
	const u = String(url ?? "").trim();
	let m = u.match(
		/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,20})/i,
	);
	if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}`;
	m = u.match(/^https?:\/\/(?:www\.|player\.)?vimeo\.com\/(?:video\/)?(\d{5,12})/i);
	if (m) return `https://player.vimeo.com/video/${m[1]}`;
	if (/^https?:\/\/(?:www\.|m\.|web\.)?facebook\.com\/[^\s"'<>]+$/i.test(u) || /^https?:\/\/fb\.watch\/[^\s"'<>]+$/i.test(u)) {
		return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false`;
	}
	return null;
};

// ----------------------------------------------------------------------------
// serialize
// ----------------------------------------------------------------------------

export interface SerializeOptions {
	/** Turn a stored media key into the absolute URL written to `src`. */
	imageUrl?: (src: string) => string;
}

const heading = (h: string): string[] => (String(h ?? "").trim() ? [`<h2>${inlineHtml(h)}</h2>`] : []);
const para = (t: string): string[] => (String(t ?? "").trim() ? [textToHtml(t)] : []);

const wrap = (type: string, body: string[], attrs = ""): string =>
	[`<section data-bc-block="${type}" data-bc-v="${BLOCK_VERSION}"${attrs}>`, ...body, `</section>`].join("\n");

const img = (src: string, alt: string, opts?: SerializeOptions): string => {
	const url = opts?.imageUrl ? opts.imageUrl(src) : src;
	return `<img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}">`;
};

const serializeOne = (b: Block, opts?: SerializeOptions): string => {
	const d = b.data || {};
	switch (b.type) {
		case "text":
		case "raw":
			return String(d.html ?? "").trim();
		case "highlights": {
			const items = (d.items || []).filter((i: HighlightsData["items"][number]) => i && (i.title || i.text));
			return wrap("highlights", [
				...heading(d.heading),
				...para(d.intro),
				"<ul>",
				...items.map((i: HighlightsData["items"][number]) => {
					const icon = i.icon ? ` data-icon="${escapeHtml(i.icon)}"` : "";
					const title = i.title ? `<strong>${inlineHtml(i.title)}</strong>` : "";
					return `<li${icon}>${[title, inlineHtml(i.text)].filter(Boolean).join(" ")}</li>`;
				}),
				"</ul>",
			]);
		}
		case "steps": {
			const items = (d.items || []).filter((i: StepsData["items"][number]) => i && (i.title || i.text));
			return wrap("steps", [
				...heading(d.heading),
				...para(d.intro),
				"<ol>",
				...items.map((i: StepsData["items"][number]) => {
					const title = i.title ? `<strong>${inlineHtml(i.title)}</strong>` : "";
					return `<li>${[title, inlineHtml(i.text)].filter(Boolean).join(" ")}</li>`;
				}),
				"</ol>",
				...(String(d.tip ?? "").trim() ? [`<blockquote>${inlineHtml(d.tip)}</blockquote>`] : []),
			]);
		}
		case "comparison": {
			const rows = (d.rows || []).filter((r: ComparisonData["rows"][number]) => r && (r.label || r.ours || r.others));
			return wrap(
				"comparison",
				[
					...heading(d.heading),
					...para(d.intro),
					"<table>",
					"<thead>",
					`<tr><th>${inlineHtml(d.featureLabel)}</th><th>${inlineHtml(d.ourLabel)}</th><th>${inlineHtml(d.otherLabel)}</th></tr>`,
					"</thead>",
					"<tbody>",
					...rows.map(
						(r: ComparisonData["rows"][number]) =>
							`<tr><td>${inlineHtml(r.label)}</td><td>${inlineHtml(r.ours)}</td><td>${inlineHtml(r.others)}</td></tr>`,
					),
					"</tbody>",
					"</table>",
				],
				` data-highlight="1"`,
			);
		}
		case "faq": {
			const items = (d.items || []).filter((i: FaqData["items"][number]) => i && (i.q || i.a));
			return wrap("faq", [
				...heading(d.heading),
				...items.flatMap((i: FaqData["items"][number]) => [
					"<details>",
					`<summary>${inlineHtml(i.q)}</summary>`,
					`<div>${textToHtml(i.a)}</div>`,
					"</details>",
				]),
			]);
		}
		case "story": {
			const side = d.imageSide === "left" ? "left" : "right";
			return wrap(
				"story",
				[
					...heading(d.heading),
					...para(d.text),
					...(String(d.image ?? "").trim() ? [`<figure>${img(d.image, d.imageAlt || d.heading || "", opts)}</figure>`] : []),
				],
				` data-image-side="${side}"`,
			);
		}
		case "info-table": {
			const rows = (d.rows || []).filter((r: InfoTableData["rows"][number]) => r && (r.label || r.value));
			return wrap("info-table", [
				...heading(d.heading),
				"<table>",
				"<tbody>",
				...rows.map(
					(r: InfoTableData["rows"][number]) =>
						`<tr><th scope="row">${inlineHtml(r.label)}</th><td>${inlineHtml(r.value)}</td></tr>`,
				),
				"</tbody>",
				"</table>",
			]);
		}
		case "video": {
			const url = safeUrl(d.url);
			return wrap(
				"video",
				[
					...heading(d.heading),
					...(url ? [`<p><a href="${escapeHtml(url)}">${inlineHtml(d.caption) || escapeHtml(url)}</a></p>`] : para(d.caption)),
				],
				url ? ` data-video-url="${escapeHtml(url)}"` : "",
			);
		}
		case "gallery": {
			const images = (d.images || []).filter((i: GalleryData["images"][number]) => i && String(i.image ?? "").trim());
			return wrap("gallery", [
				...heading(d.heading),
				...images.map((i: GalleryData["images"][number]) => {
					const cap = String(i.caption ?? "").trim();
					return `<figure>${img(i.image, cap, opts)}${cap ? `<figcaption>${inlineHtml(cap)}</figcaption>` : ""}</figure>`;
				}),
			]);
		}
		default:
			return String(b.raw ?? "");
	}
};

/**
 * Blocks → one HTML string. A block that was never edited is written back from
 * the exact slice it was parsed from, so saving a product cannot rewrite
 * content the merchant did not touch.
 */
export const serializeBlocks = (blocks: Block[], opts?: SerializeOptions): string =>
	blocks
		.map((b) => {
			if (!b.dirty && typeof b.raw === "string") return b.raw.trim();
			const out = serializeOne(b, opts);
			// A section added but not filled in yet is not written: it would show
			// on the store as an empty band.
			const structured = (STRUCTURED_BLOCK_TYPES as string[]).includes(b.type);
			return structured && !textOf(out) && !/<img\b|data-video-url=/i.test(out) ? "" : out;
		})
		.filter((s) => s.length > 0)
		.join("\n");

// ----------------------------------------------------------------------------
// parse
// ----------------------------------------------------------------------------

const SECTION_OPEN = /<section\b[^>]*\bdata-bc-block\s*=\s*(?:"[^"]*"|'[^']*')[^>]*>/gi;

export const hasBlockMarkers = (html: string): boolean =>
	/<section\b[^>]*\bdata-bc-block\s*=/i.test(String(html ?? ""));

/** Pull a leading <h2> off a section body. */
const takeHeading = (body: string): { heading: string; rest: string } => {
	const m = body.match(/^\s*<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
	return m ? { heading: inlineText(m[1]), rest: body.slice(m[0].length) } : { heading: "", rest: body };
};

/** Paragraph text that sits before the first `<tag` in `body`. */
const leadText = (body: string, tag: string): { text: string; rest: string } => {
	const at = body.search(new RegExp(`<${tag}\\b`, "i"));
	if (at < 0) return { text: htmlToText(body), rest: "" };
	return { text: htmlToText(body.slice(0, at)), rest: body.slice(at) };
};

const cellsOf = (tr: string): Array<{ th: boolean; html: string }> => {
	const cells: Array<{ th: boolean; html: string }> = [];
	const re = /<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi;
	let m: RegExpExecArray | null;
	while ((m = re.exec(tr)) !== null) cells.push({ th: m[1].toLowerCase() === "th", html: m[2] });
	return cells;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const parseSection = (type: string, open: string, inner: string): any | null => {
	const { heading: h, rest } = takeHeading(inner);
	switch (type) {
		case "highlights": {
			const { text: intro, rest: after } = leadText(rest, "ul");
			const ul = elementsOf(after, "ul")[0];
			if (!ul) return null;
			const items = elementsOf(ul.inner, "li").map((li) => {
				const { title, rest: body } = splitLead(li.inner);
				return { icon: attrOf(li.open, "data-icon"), title: inlineText(title), text: inlineText(body) };
			});
			return { heading: h, intro, items } as HighlightsData;
		}
		case "steps": {
			const { text: intro, rest: after } = leadText(rest, "ol");
			const ol = elementsOf(after, "ol")[0];
			if (!ol) return null;
			const items = elementsOf(ol.inner, "li").map((li) => {
				const { title, rest: body } = splitLead(li.inner);
				return { title: inlineText(title), text: inlineText(body) };
			});
			const tip = elementsOf(after.slice(ol.end), "blockquote")[0];
			return { heading: h, intro, items, tip: tip ? inlineText(tip.inner) : "" } as StepsData;
		}
		case "comparison": {
			const { text: intro, rest: after } = leadText(rest, "table");
			const table = elementsOf(after, "table")[0];
			if (!table) return null;
			const rows = elementsOf(table.inner, "tr").map((tr) => cellsOf(tr.inner)).filter((r) => r.length);
			if (!rows.length || rows.some((r) => r.length !== 3) || !rows[0].every((c) => c.th)) return null;
			const [head, ...body] = rows;
			return {
				heading: h,
				intro,
				featureLabel: inlineText(head[0].html),
				ourLabel: inlineText(head[1].html),
				otherLabel: inlineText(head[2].html),
				rows: body.map((r) => ({ label: inlineText(r[0].html), ours: inlineText(r[1].html), others: inlineText(r[2].html) })),
			} as ComparisonData;
		}
		case "faq": {
			const items = elementsOf(rest, "details").map((d) => {
				const sm = d.inner.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
				return { q: sm ? inlineText(sm[1]) : "", a: htmlToText(sm ? d.inner.replace(sm[0], "") : d.inner) };
			});
			if (!items.length) return null;
			return { heading: h, items } as FaqData;
		}
		case "story": {
			const im = rest.match(/<img\b[^>]*>/i);
			const body = rest.replace(/<figure\b[\s\S]*?<\/figure>/gi, "").replace(/<img\b[^>]*>/gi, "");
			return {
				heading: h,
				text: htmlToText(body),
				image: im ? attrOf(im[0], "src") : "",
				imageAlt: im ? attrOf(im[0], "alt") : "",
				imageSide: attrOf(open, "data-image-side") === "left" ? "left" : "right",
			} as StoryData;
		}
		case "info-table": {
			const table = elementsOf(rest, "table")[0];
			if (!table) return null;
			const rows = elementsOf(table.inner, "tr").map((tr) => cellsOf(tr.inner)).filter((r) => r.length);
			if (rows.some((r) => r.length !== 2)) return null;
			return {
				heading: h,
				rows: rows.map((r) => ({ label: inlineText(r[0].html), value: inlineText(r[1].html) })),
			} as InfoTableData;
		}
		case "video": {
			const url = safeUrl(attrOf(open, "data-video-url"));
			const a = rest.match(/<a\b[^>]*>([\s\S]*?)<\/a>/i);
			const caption = a ? inlineText(a[1]) : htmlToText(rest);
			return { heading: h, url, caption: caption === url ? "" : caption } as VideoData;
		}
		case "gallery": {
			const figures = elementsOf(rest, "figure");
			const images = figures.length
				? figures.map((f) => {
						const im = f.inner.match(/<img\b[^>]*>/i);
						const cap = f.inner.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i);
						return { image: im ? attrOf(im[0], "src") : "", caption: cap ? inlineText(cap[1]) : "" };
					})
				: (rest.match(/<img\b[^>]*>/gi) || []).map((t) => ({ image: attrOf(t, "src"), caption: attrOf(t, "alt") }));
			return { heading: h, images: images.filter((i) => i.image) } as GalleryData;
		}
		default:
			return null;
	}
};

const textBlock = (html: string): Block => ({ id: newBlockId(), type: "text", data: { html: html.trim() }, raw: html.trim() });

/**
 * Split a run of unmarked HTML into text blocks, lifting every run of
 * `<details>` (with the `<h2>` right before it) into an FAQ block. The rich
 * text editor has no details node, so FAQ left inside a text block would be
 * dropped the first time that block is edited.
 */
const splitUnmarked = (html: string): Block[] => {
	const out: Block[] = [];
	const details = elementsOf(html, "details");
	if (!details.length) {
		if (textOf(html) || /<(img|table|hr|iframe|video)\b/i.test(html)) out.push(textBlock(html));
		return out;
	}
	// Group details separated only by whitespace.
	const runs: Array<{ start: number; end: number }> = [];
	for (const d of details) {
		const last = runs[runs.length - 1];
		if (last && !html.slice(last.end, d.start).trim()) last.end = d.end;
		else runs.push({ start: d.start, end: d.end });
	}
	let pos = 0;
	for (const run of runs) {
		let before = html.slice(pos, run.start);
		let start = run.start;
		const hm = before.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>\s*$/i);
		if (hm) {
			start = pos + before.length - hm[0].length;
			before = html.slice(pos, start);
		}
		if (textOf(before) || /<(img|table|hr)\b/i.test(before)) out.push(textBlock(before));
		const raw = html.slice(start, run.end);
		const data = parseSection("faq", "", raw) as FaqData | null;
		out.push(data ? { id: newBlockId(), type: "faq", data, raw: raw.trim() } : textBlock(raw));
		pos = run.end;
	}
	const tail = html.slice(pos);
	if (textOf(tail) || /<(img|table|hr)\b/i.test(tail)) out.push(textBlock(tail));
	return out;
};

/** One HTML string → blocks. Never throws; unknown content is kept as-is. */
export const parseBlocks = (source: string): Block[] => {
	const html = String(source ?? "");
	const blocks: Block[] = [];
	let pos = 0;
	SECTION_OPEN.lastIndex = 0;
	let m: RegExpExecArray | null;
	while ((m = SECTION_OPEN.exec(html)) !== null) {
		const end = closeOf(html, "section", m.index);
		blocks.push(...splitUnmarked(html.slice(pos, m.index)));
		const raw = html.slice(m.index, end);
		const inner = raw.slice(m[0].length).replace(/<\/section\s*>\s*$/i, "");
		const type = attrOf(m[0], "data-bc-block");
		const version = parseInt(attrOf(m[0], "data-bc-v") || "1", 10) || 1;
		const data =
			version <= BLOCK_VERSION && (STRUCTURED_BLOCK_TYPES as string[]).includes(type) ? parseSection(type, m[0], inner) : null;
		blocks.push(
			data
				? { id: newBlockId(), type: type as BlockType, data, raw }
				: // Unknown type, newer version or a shape we cannot read: keep the bytes.
					{ id: newBlockId(), type: "raw", data: { html: raw }, raw },
		);
		pos = end;
		SECTION_OPEN.lastIndex = end;
	}
	blocks.push(...splitUnmarked(html.slice(pos)));
	return blocks;
};

/** All visible text of a description — for excerpts, never for display. */
export const blocksToText = (html: string): string => textOf(String(html ?? "").replace(/<\/(p|li|h[1-6]|td|th|summary|div)\s*>/gi, " "));

/** A new, empty block of a type, ready for the editor. */
export const emptyBlock = (type: BlockType): Block => {
	const data: Record<string, unknown> = (() => {
		switch (type) {
			case "highlights":
				return { heading: "", intro: "", items: [{ icon: "leaf", title: "", text: "" }] };
			case "steps":
				return { heading: "", intro: "", items: [{ title: "", text: "" }], tip: "" };
			case "comparison":
				return { heading: "", intro: "", featureLabel: "", ourLabel: "", otherLabel: "", rows: [{ label: "", ours: "", others: "" }] };
			case "faq":
				return { heading: "", items: [{ q: "", a: "" }] };
			case "story":
				return { heading: "", text: "", image: "", imageAlt: "", imageSide: "right" };
			case "info-table":
				return { heading: "", rows: [{ label: "", value: "" }] };
			case "video":
				return { heading: "", url: "", caption: "" };
			case "gallery":
				return { heading: "", images: [] };
			default:
				return { html: "" };
		}
	})();
	return { id: newBlockId(), type, data, dirty: true };
};
