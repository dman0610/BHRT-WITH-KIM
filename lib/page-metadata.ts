import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/** Must match `title.template` in app/layout.tsx. */
const SUFFIX = ` | ${SITE.name}`;

/**
 * Per-page metadata: title, description, canonical, and the page's own Open
 * Graph and Twitter tags.
 *
 * WHY THIS EXISTS (2026-12-10)
 * Next merges metadata SHALLOWLY: a page that sets `title` but not
 * `openGraph` inherits the root layout's `openGraph` object whole. Until this
 * helper, every one of the 38 pages shipped the homepage's og:title,
 * og:description and og:url, so a shared link to /bhrt-cost-utah previewed as
 * the homepage and told link-unfurlers (and any crawler reading Open Graph)
 * that its URL was "/". Use this for every page's metadata so the social tags
 * always describe the page they are on.
 *
 * The image must be listed here: once a page sets its own `openGraph`, Next
 * no longer adds the file-based app/opengraph-image.png to it (verify's
 * "og:image" check caught that). Keep width, height and alt in step with
 * that file and app/opengraph-image.alt.txt.
 */
const IMAGE = {
  url: "/opengraph-image.png",
  width: 1520,
  height: 800,
  alt: "BHRT with Kim. Balance. Restore. Thrive. Virtual bioidentical hormone therapy in Utah.",
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  /** The title segment; the layout template appends " | BHRT with Kim". */
  title: string;
  description: string;
  /** Root-relative canonical path, e.g. "/about". */
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = `${title}${SUFFIX}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_US",
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
      images: [IMAGE],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [IMAGE] },
  };
}
