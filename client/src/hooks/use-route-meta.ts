import { useEffect } from "react";
import { useLocation } from "wouter";
import {
  getSeoMetaPage,
  renderSeoMeta,
  SEO_OVERRIDES_ID,
  type SeoOverrideMap,
} from "@shared/seo";

function readOverrides(): SeoOverrideMap {
  try {
    return JSON.parse(document.getElementById(SEO_OVERRIDES_ID)?.textContent || "{}");
  } catch {
    return {};
  }
}

// Tags that belong to a single page, and how to find each one in the live head.
const PAGE_TAGS = [
  "title",
  'link[rel="canonical"]',
  'script[type="application/ld+json"]',
];

function selectorFor(meta: Element) {
  const attribute = meta.hasAttribute("property") ? "property" : "name";
  return `meta[${attribute}="${meta.getAttribute(attribute)}"]`;
}

/** Rewrites the page's head tags from the same markup the build bakes into its HTML. */
export function applyRouteMeta(pathname: string) {
  const page = getSeoMetaPage(pathname, readOverrides());
  const next = new DOMParser().parseFromString(
    `<!DOCTYPE html><html><head>${renderSeoMeta(page)}</head></html>`,
    "text/html",
  ).head;

  const selectors = [...PAGE_TAGS, ...Array.from(next.querySelectorAll("meta"), selectorFor)];
  for (const selector of selectors) {
    const source = next.querySelector(selector);
    if (!source) continue;
    const replacement = document.importNode(source, true);
    const current = document.head.querySelector(selector);
    if (current) current.replaceWith(replacement);
    else document.head.appendChild(replacement);
  }
}

/**
 * Keeps title, description, canonical, Open Graph, Twitter and JSON-LD on the
 * current page after client-side (wouter) navigation. This is the only place
 * that touches them: pages must not set document.title themselves. Call it once,
 * below ThemeProvider, whose GA page_view effect runs later and reads the title.
 */
export function useRouteMeta() {
  const [pathname] = useLocation();
  useEffect(() => {
    applyRouteMeta(pathname);
  }, [pathname]);
}
