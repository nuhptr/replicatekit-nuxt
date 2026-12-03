import type { IHtmlSanitizer } from "./contracts";

/** Strict element allowlist shared between the native Sanitizer API and DOMPurify fallback. */
const ALLOWED_ELEMENTS = [
   "p",
   "br",
   "b",
   "i",
   "strong",
   "em",
   "ul",
   "ol",
   "li",
   "h2",
   "h3",
   "h4",
   "span",
   "a",
] as const;

/** Safe attributes permitted on sanitized rich-text descriptions. */
const ALLOWED_ATTRIBUTES = ["class", "href", "rel", "target"] as const;

type DomPurifyLike = {
   sanitize: (dirty: string, config: Record<string, unknown>) => string;
};

let domPurifyLoader: Promise<DomPurifyLike> | null = null;

/**
 * Lazily imports `dompurify` only in browsers that lack the native Sanitizer API.
 * Keeps modern browser bundles lean via code splitting.
 */
function loadDomPurify(): Promise<DomPurifyLike> {
   domPurifyLoader ??= import("dompurify").then((mod) => (mod.default ?? mod) as DomPurifyLike);
   return domPurifyLoader;
}

/**
 * Progressive HTML sanitizer implementing `IHtmlSanitizer`.
 *
 * Uses the native `Element.prototype.setHTML()` Sanitizer API when supported,
 * and falls back to code-split DOMPurify with matching restrictive rules in older browsers.
 */
export class ProgressiveHtmlSanitizer implements IHtmlSanitizer {
   /**
    * Sanitizes `rawHtml` and safely mounts it inside `target`.
    */
   async renderSafeHtml(target: HTMLElement, rawHtml: string): Promise<void> {
      if (!rawHtml) {
         target.textContent = "";
         return;
      }

      const elements = [...ALLOWED_ELEMENTS];
      const attributes = [...ALLOWED_ATTRIBUTES];

      if (typeof Element !== "undefined" && "setHTML" in Element.prototype) {
         const elementWithSetHtml = target as HTMLElement & {
            setHTML: (
               input: string,
               options?: { sanitizer?: { elements?: string[]; attributes?: string[] } },
            ) => void;
         };
         elementWithSetHtml.setHTML(rawHtml, { sanitizer: { elements, attributes } });
         return;
      }

      const DOMPurify = await loadDomPurify();
      target.innerHTML = DOMPurify.sanitize(rawHtml, {
         ALLOWED_TAGS: [...elements, "#text"],
         ALLOWED_ATTR: attributes,
         ALLOW_ARIA_ATTR: false,
         ALLOW_DATA_ATTR: false,
         KEEP_CONTENT: false,
      });
   }
}

/**
 * Factory returning the default progressive HTML sanitizer.
 */
export function createHtmlSanitizer(): IHtmlSanitizer {
   return new ProgressiveHtmlSanitizer();
}
