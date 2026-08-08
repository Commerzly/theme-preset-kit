// =============================================================================
// HTML / CSS sanitization — KIT MIRROR of app-03's `src/lib/security/sanitize`.
//
// Merchant-authored HTML (product and category descriptions, blog content,
// content-editor widgets) is rendered on the SAME ORIGIN as the checkout. Passed
// straight to `dangerouslySetInnerHTML`, a malicious or compromised merchant or
// staff account can inject a card skimmer, or exfiltrate a shopper's session
// token, into every page of that storefront. Always route such HTML through
// `sanitizeHtml` first.
//
// After a theme is integrated, `../imports` resolves to app-03's barrel and this
// file is replaced by the real implementation there, which uses DOMPurify. This
// version exists so the kit typechecks and the local preview behaves the same
// way; it is deliberately conservative rather than clever. Do NOT rely on it as
// your only defence — it is the dev-time stand-in for the production sanitizer.
// =============================================================================

/** Tags that can execute or embed hostile content. Dropped with their content. */
const FORBIDDEN_TAGS = [
	"script",
	"iframe",
	"object",
	"embed",
	"base",
	"form",
	"link",
	"meta",
	"style",
];

/**
 * Sanitize merchant/CMS HTML for injection via dangerouslySetInnerHTML.
 * Strips executable tags, inline event handlers and javascript: URLs.
 */
export function sanitizeHtml(dirty: string | null | undefined): string {
	if (!dirty) return "";
	let out = String(dirty);

	// Whole elements, including their content.
	for (const tag of FORBIDDEN_TAGS) {
		out = out.replace(
			new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}\\s*>`, "gi"),
			""
		);
		// …and any self-closing or unterminated leftovers.
		out = out.replace(new RegExp(`<\\/?${tag}\\b[^>]*>`, "gi"), "");
	}

	// Inline event handlers: onclick=, onload=, onerror=… quoted or bare.
	out = out.replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "");
	out = out.replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "");
	out = out.replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, "");

	// javascript: / vbscript: URLs in any attribute.
	out = out.replace(/(href|src|xlink:href|action|formaction)\s*=\s*(["'])\s*(javascript|vbscript):[^"']*\2/gi, "");
	// srcdoc smuggles a whole document past the tag filters.
	out = out.replace(/\ssrcdoc\s*=\s*(["'])[\s\S]*?\1/gi, "");

	return out;
}

/**
 * Sanitize merchant-authored CSS before injecting into a <style> element.
 * Blocks the handful of CSS constructs that can execute or phone home.
 */
export function sanitizeCss(dirty: string | null | undefined): string {
	if (!dirty) return "";
	return String(dirty)
		.replace(/<\/?style\b[^>]*>/gi, "")
		.replace(/expression\s*\(/gi, "")
		.replace(/@import\b[^;]*;?/gi, "")
		.replace(/(javascript|vbscript):/gi, "")
		.replace(/behavior\s*:/gi, "");
}
