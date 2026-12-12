import { useEffect } from "react";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  absoluteUrl,
} from "../../site.config";

export type SeoMode = "index" | "noindex";

/**
 * Keeps document title + robots in sync with the active screen.
 * Share/result URLs with personal checklist state must stay noindex.
 */
export function DocumentHead({ mode }: { mode: SeoMode }) {
  useEffect(() => {
    const title = `${SITE_NAME} — ${SITE_TAGLINE}`;
    document.title = title;

    upsertMeta("name", "description", SITE_DESCRIPTION);
    upsertLink("canonical", absoluteUrl("/"));

    if (mode === "noindex") {
      upsertMeta("name", "robots", "noindex, nofollow");
      upsertMeta("name", "googlebot", "noindex, nofollow");
    } else {
      removeMeta("name", "robots");
      removeMeta("name", "googlebot");
    }
  }, [mode]);

  return null;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  const sel = `meta[${attr}="${key}"]`;
  let el = document.head.querySelector(sel) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function removeMeta(attr: "name" | "property", key: string) {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}
