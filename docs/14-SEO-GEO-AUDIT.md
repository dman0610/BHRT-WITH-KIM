# 14 — SEO and AI-search audit, 2026-12-10

Branch `seo-overhaul`. Owner: Dallin.

**Read this before another SEO or "GEO" pass.** It records what was measured,
what was fixed, and which recommendations were deliberately not followed, so
the same ground isn't re-covered.

The brief was a "master prompt" from another AI session. It was used as a
checklist, not a script. Where it conflicted with the verified facts in
[00-BUSINESS-FACTS.md](00-BUSINESS-FACTS.md) or with Dallin's standing
decisions, those won. The design was frozen: nothing visible could change.

---

## What Google says (read 2026-12-10, Search Central)

- **AI Overviews and AI Mode need nothing special.** "You don't need to create
  new machine readable files, AI text files, markup, or Markdown to appear in
  Google Search." llms.txt: "Google Search ignores them." "There's no
  requirement to break your content into tiny pieces for AI." Eligibility: the
  page must be indexed and eligible to show "with a snippet", and the site must
  be included in Search generative AI features in Search Console.
- **Doorway abuse** names "pages targeted at specific regions or cities that
  funnel users to one page". **Keyword stuffing** names "blocks of text that
  list cities and regions".
- **Sitemaps:** Google ignores `priority` and `changefreq`; it uses `lastmod`
  only if it is "consistently and verifiably accurate".
- **FAQ rich results** stopped showing in Google on 2026-05-07. FAQPage markup
  now earns nothing in Google; it stays only where a visible FAQ exists.
- **Self-serving reviews:** a business's own reviews on its own pages are
  ineligible for stars. The site has never marked them up; verify enforces it.
- **Titles/descriptions:** no character limit (truncated by width); unique per
  page; site name at one end with a delimiter.

**Optimising for AI search is ordinary SEO.** Nothing in this pass targets AI
systems specifically.

---

## Measured baseline (local production build, all 38 sitemap URLs)

| Check | Result |
|---|---|
| Status / robots | 38 × 200, all `index, follow`, no snippet blockers |
| Titles, descriptions | all unique; descriptions 141–155 chars |
| Canonical | all self-referencing |
| H1 | exactly one on every page |
| JSON-LD | all parse; MedicalBusiness + Person + WebSite sitewide, MedicalWebPage with `reviewedBy` on health pages, BreadcrumbList, Offer prices from `lib/site.ts` |
| Click depth | every page within 2 clicks of `/` |
| City (schema vs visible) | **Lehi in both.** The outside audit's "schema says South Jordan" came from a stale third-party index |
| Sitemap `lastmod` | **honest** (content fingerprints, [13-INDEXING.md](13-INDEXING.md)). The outside audit's "build-time stamping" reading was wrong: the 11-28 dates were the real redesign date |
| City pages | 6-word-shingle overlap between pairs **11.5–15.9%** (city names masked) vs **9.2%** between two unrelated symptom pages. Each has its own angle; they are not name-swapped templates |
| "doctor/physician/MD" | present, all legitimate: Kim's own story, "Rachel Rubin, MD" (a verified training provider), the disclaimer's "physician-patient relationship", and educational answers such as "Does a hormone provider need to be a physician? No." None implies Kim is a physician. Kept |

---

## What changed (all invisible)

Visual regression: 76 full-page screenshots (every sitemap URL at 390 and
1440px, reduced motion, homepage pinned to `?sky=day`) before and after.
**0 pixels differ** (threshold 16/255). A repeat capture of the baseline also
showed 0, so the comparison has no noise.

1. **Open Graph / Twitter tags were the homepage's on every page.** Next merges
   metadata shallowly, so pages that set only `title` inherited the layout's
   whole `openGraph` object: all 38 pages had the homepage's og:title,
   og:description and **og:url = "/"**. A shared link to any page previewed as
   the homepage. New `lib/page-metadata.ts` (`pageMetadata()`) now builds
   title, description, canonical, og and twitter per page; all 19 metadata
   exports use it. 38 distinct og:titles, each og:url self-referencing.
2. **Search vocabulary in titles/descriptions.** Patients search "online" and
   "telehealth"; the site said only "virtual". Body copy was left alone (Kim
   reviewed it, and Google matches these synonyms anyway).

   | Page | Before | After |
   |---|---|---|
   | `/` title | Bioidentical Hormone Therapy in Utah | **Online** Bioidentical Hormone Therapy in Utah |
   | `/` description | …by virtual visit to women across Utah. Free phone consultation. Pricing published. | …online to women across Utah, by telehealth visit from home. Free 15-minute call. Prices published. |
   | `/services` title | BHRT Services & Pricing | **Online** BHRT Services & Pricing |
   | `/services` description | …Virtual care across Utah. | …Telehealth across Utah. |
   | `/about` title | Meet Kim Yadon, FNP-C | Kim Yadon, FNP-C, Hormone Nurse Practitioner |
   | `/bhrt-cost-utah` description | What BHRT costs with Kim Yadon… for two visits… | Online BHRT costs in Utah with Kim Yadon… for two telehealth visits… |

3. **Schema:** `telephone` is now E.164 (`+18015730606`), as Google's
   LocalBusiness guidance recommends. **`paymentAccepted: "Cash, credit card"`
   removed**: no business fact records which payment methods are taken (asked
   in OPEN-QUESTIONS).
4. **robots.txt** names the search/answer agents that put the site into AI
   answers with a link: Claude-SearchBot, Claude-User, Applebot (alongside the
   existing OAI-SearchBot, ChatGPT-User, PerplexityBot). Training crawlers keep
   their existing "allowed" setting (a business decision, unchanged).
5. `<html lang="en-US">` (was `en`).
6. **Phone menu:** Home (and the wordmark) on the homepage now scroll back to
   the top of the hero; a same-URL link did not scroll.

Titles, descriptions and JSON-LD are part of the content fingerprint, so all
38 sitemap dates honestly moved to 2026-12-10.

---

## Recommendations deliberately not followed

| From the brief | Why not |
|---|---|
| Ban "doctor/physician/MD" sitewide | The intent (never imply Kim is a physician) already holds. Removing "Rachel Rubin, MD" would misstate a verified fact; the other uses are accurate patient education |
| Render Kim as "FNP-C, CDCES"; add a postal code to schema | 00-BUSINESS-FACTS: `Kim Yadon, FNP-C` verbatim; no ZIP is recorded. CDCES is listed as a credential, which is correct |
| Bing Webmaster Tools, Bing Places, IndexNow | Dallin ruled Bing out (2026-09-22) |
| Rebuild `lastmod` from git commit dates | The fingerprint method is more accurate than commit dates and already enforced by verify |
| Drop sitemap `priority`/`changefreq` | Google ignores them; removing them changes nothing. Left alone |
| Remove llms.txt | Google ignores it, but it costs nothing and other assistants read it |
| A `seo-proposals` branch of new visible sections | Most proposed items already exist (visible "Reviewed by Kim Yadon, FNP-C" bylines on 23 pages, cited sources, question H2s, FAQ blocks). New visible work waits for the design freeze to lift |
| Consolidate city pages | Measured as distinct (above). Don't add more; revisit only if Search Console shows them as duplicates |
| GBP name format "brand: practitioner" | 00-BUSINESS-FACTS keeps "BHRT with Kim" as the one name |

---

## Copy for Kim to review (flagged, not edited)

Service descriptions in `SERVICES` (lib/constants.ts). These are hers and may
only change with her input:

- **Detox Support:** "Support your body's natural elimination pathways through
  sweat…". "Detox" is a claim category the FTC and ACOG treat sceptically;
  suggest naming what is actually done, e.g. "Reducing everyday exposure to
  endocrine-disrupting chemicals", which matches the cited article.
- **Natural Remedies:** "Nature provides powerful tools when you know how to
  use them." An efficacy claim without substance; suggest cutting the
  sentence.
- **Sleep Optimization:** "Quality sleep is when your body repairs, restores,
  and rebalances hormones." Second person and overstated; suggest "Sleep
  affects how several hormones are regulated."

The bioidentical-vs-conventional safety claims the brief worried about are
already handled correctly on `/bhrt-vs-hrt` ("any source presenting
bioidentical hormones as risk-free is overstating the evidence").

---

## Dallin's to-do (Google only)

1. **Search Console → URL inspection** (search bar at the top) → paste each URL
   → **Request indexing**: `https://bhrtwithkim.com/`, `/services`, `/about`,
   `/bhrt-cost-utah`. These titles changed. One at a time; Google caps daily
   requests.
2. **Search Console → Settings:** confirm the site is included in Search
   generative AI features (Google's guide says this is required for AI
   Overviews / AI Mode). The exact control was not verified here; if it isn't
   under Settings, skip it and tell Claude what you see.
3. **Send Kim's Google Business Profile "Share" link** (already in
   OPEN-QUESTIONS). It goes into the schema's `sameAs`, connecting the site to
   the listing that carries the reviews.
4. **WorldLink listing:** check the ZIP it shows (84048) is the one on Kim's
   Google listing.
5. Off-site, unchanged from the roadmap: real reviews (no incentive), health
   directories, and a link from any other site Kim runs.
