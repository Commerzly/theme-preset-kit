// Theme-kit mirror of the storefront's lib/product-blocks/parse.ts: sanitize
// first, then split. (The storefront demotes <h1> too; the kit stub cannot.)
import { parseBlocks, type Block } from "./core";
import { sanitizeHtml } from "../security/sanitize";

export const parseDescriptionBlocks = (html: string): Block[] => parseBlocks(sanitizeHtml(html || ""));
