# 10 — Roadmap

Last updated: 2026-11-28 · Owner: Dallin

**Where things stand and what comes next.** Keep this short. The full phase
history of the August build (Phases 0–13, every decision and measurement) is in
[archive/2026-08-build-log.md](archive/2026-08-build-log.md); the launch runbook
is in [archive/2026-08-launch-runbook.md](archive/2026-08-launch-runbook.md).

---

## Where things stand — 2026-09-22

Live at `https://bhrtwithkim.com` since 2026-08-16. 39 sitemap URLs.
`npm run verify` runs 25 guard sections and is green.

### Search Console, last 3 months (data through 2026-09-20)

| Clicks | Impressions | CTR | Avg position | Queries |
|---|---|---|---|---|
| 6 | 513 | 1.2% | 42 | 74 |

| Query | Impr. | Page that should win |
|---|---|---|
| bhrt salt lake city | 39 | `/service-areas/salt-lake-city` |
| bhrt draper ut · bhrt draper, ut · bhrt clinic draper ut | 24 | `/service-areas/draper` |
| bhrt utah | 14 | `/` |
| bhrt ogden | 9 | *no page — see "Decisions waiting on data"* |
| bhrt west ashley | 8 | none — South Carolina, irrelevant |
| bhrt sandy utah | 7 | `/service-areas/sandy` |
| womens health clinic | 6 | none — generic, not targeted |
| menopause tiredness | 5 | `/symptoms/menopause-fatigue` |

**The demand is almost entirely "BHRT + city".** That is local intent, where the
map pack sits above the organic results — so the Google Business Profile matters
as much as any page.

### Indexing

20 of 39 indexed; **19 "Discovered – currently not indexed"**, flat since
2026-08-17. The stale-sitemap fix deployed 2026-09-21. **Re-check around
2026-10-05.** Everything ruled out, with measurements, is in
[13-INDEXING.md](13-INDEXING.md) — read it before theorising.

### Google Business Profile

| Field | State |
|---|---|
| Hours Mon–Fri 9:00–5:00 | ✅ fixed (Dallin, confirmed 2026-09-22) |
| Website → `https://bhrtwithkim.com` | ✅ linked (confirmed 2026-09-22) |
| Description → canonical entity statement | ✅ submitted 2026-09-22 (pending Google review) — text in [12-CITATIONS.md](12-CITATIONS.md) |
| Services | ✅ being added 2026-09-22 under *Nurse practitioner*, "No price" (pending review, up to 1 day) |
| Categories | ✅ unchanged: Nurse practitioner (primary), Medical clinic, Wellness center, Women's health clinic. **Checked 2026-09-22: Google offers no category matching "hormone", "menopause" or "therapy"** — don't search again |
| Onsite services attribute | ✅ **No** — correct, all visits are virtual |
| House photo | "See outside" is Google Street View, which owners cannot remove; only uploaded photos can be |
| Reviews | **5**, rated 5.0, on 2026-09-22 (1 on 2026-08-16). Two unanswered — reply without confirming patient status |
| Customer interactions | **79** on 2026-09-22 (28 on 2026-08-16) |
| "Add a map to your website" card | ⚠️ **Ignore.** It would put the home-address pin on the website, which the address policy forbids |

---

## What 2026 research says actually moves this business

Checked 2026-09-22. Sources are primary where they exist.

| Surface | What decides it | Source |
|---|---|---|
| **Map pack** ("bhrt draper ut") | Primary GBP category, proximity to the searcher, keywords in the business name, **reviews** (rating, count, recency). Review signals rose to ~20% of local-pack weight | [Whitespark 2026 Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/) |
| **Local organic** | A dedicated page per service, geographic relevance of the content, link authority | same |
| **AI answers** (ChatGPT, Gemini, AI Mode) | Mostly **off-site**: named in curated "best of" lists, prominence on industry sites, unstructured mentions, authoritative review sites. GBP drops to a minor factor | same |
| **Google AI Overviews / AI Mode** | "No additional requirements… nor other special optimizations." No special markup or AI text files needed; normal SEO applies | [Google Search Central — AI features](https://developers.google.com/search/docs/appearance/ai-features) |

The practical reading: **the website is now close to as good as on-site work can
make it.** The remaining multipliers are reviews, the GBP, health-directory
listings and genuine third-party mentions. Another page or schema type will not
outrun those.

### Algorithm updates since launch

From [Google's Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history):
March and May 2026 core updates; spam updates in March, June and **August
18–20** (two days after launch). **No core update since June.** Some SEO blogs
describe an "August core update, Aug 26–Sep 21" — it is not on Google's
dashboard; don't cite it. The August spam update hit sites with tens of
thousands of programmatic pages; the 19-page indexing plateau started 2026-08-17,
the day *before* it, so it is not the cause.

---

## SEO / AI-search pass — deployed 2026-12-10 (branch `seo-overhaul` merged to `main`, restore tag `before-seo-overhaul`)

Full record: [14-SEO-GEO-AUDIT.md](14-SEO-GEO-AUDIT.md). Nothing visible changed (76 screenshots, 0 pixels different).

- **Every page shared the homepage's Open Graph tags** (og:url "/" on all 38). `lib/page-metadata.ts` now gives each page its own; use it for any new page
- Titles/descriptions gained "online" / "telehealth" on `/`, `/services`, `/about`, `/bhrt-cost-utah`
- Schema phone in E.164; unverified `paymentAccepted` removed (asked Kim); robots.txt names Claude-SearchBot, Claude-User, Applebot; `lang="en-US"`
- Phone menu: Home scrolls to the top of the hero on the homepage
- Measured and left alone: canonicals, H1s, JSON-LD, click depth, honest sitemap dates, city pages (distinct, not doorways)


## Photo hero — deployed 2026-12-10 (branch `photo-hero` merged to `main`)

Restore point: tag `before-photo-hero` (the live baked-meadow hero).

- **Kim's mock, simplified:** "Feel like yourself again." beside a photo of a woman resting; one forest button (the free call) and the package link. Quiz button and "Now accepting new patients" pill removed from the hero
- **Copy:** her subhead ("Hormones can help you sleep better, have more energy…") is an efficacy promise, so it was replaced with facts: who the care is for, Kim Yadon, FNP-C, virtual across Utah. The H1 keeps the "Bioidentical Hormone Therapy in Utah" kicker
- **Photo** (`public/hero/hero-rest.jpg`): cropped from the mock (544px of clean image) and upscaled 4× with EDSR super-resolution. ⚠️ **Replace it with the original image when Kim or ChatGPT can supply it** (same file name; no code change)
- **Time of day kept**, re-read as the light in the room: background + a multiply tint on the photo, cream text and button in the dark looks. Text contrast measured against rendered pixels at 390–1920px in all six looks: worst 4.84:1
- **Booking colour: gold → pale sage, sitewide** (Dallin, 2026-12-10). Token renamed `gold` → `book` (`#DCE6DD`, forest/50 border, forest-deep text 9.69:1); verify now fails on any `gold` class. Footer link hover went from gold to white + underline
- **Phone menu** (`Navbar.tsx`): full-screen sheet; the header keeps its cream bar while open (the wordmark and Book button used to float over the dimmed page); header "Book free call" hides while the sheet is open, since the sheet ends with the full booking button; **Home** is the first item (a visitor couldn't find the homepage). The menu link "Services & pricing" is now "All services & prices" so it doesn't repeat its group label
- **Meadow removed** (component, art source, 80 images, `bake:meadow`). The Brusha license question below is moot once this ships
- **Performance, measured against the live meadow on the same machine:** homepage HTML 235→220KB; hero image ~40KB on a phone, 36KB desktop, 71KB retina (meadow ~98/75KB); desktop LCP 850→660–740ms first visit; phone (4× CPU, no GPU) scroll main thread 16.4→16.0%, raster on load 20→17ms, image decode 287→129ms. Idle: 0% on both. The only motion is a one-time 1.8s settle of the photo after the intro

## Hero redesign — deployed 2026-12-06 (branch `hero-intro` merged to `main`)

Restore point: tag `before-hero-intro` (the site before this work).

- **Brand intro** (`BrandIntro.tsx`): the wordmark draws in and flies to the logo, ~2.45s, once per visit, skippable, CSS-first
- **Meadow** (`HeroMeadow.tsx`): paper-cut scene replaces Kim's headshot; **still** — the only motion is a one-time rise on load (idle sway lagged; Dallin: "freeze everything"). Proof row and symptom chips removed (repeats of the sections below)
- **Package link** now reads "$400 for your first two visits"
- **Meet Kim moved up** under the trust strip: her photo ~1,280px down a phone, was ~6,400px
- **Time-of-day sky** (`hero-sky-script.ts`): six contrast-checked looks from the real sun over Lehi; preview with `/?sky=cycle`
- **Meadow baked to images** (deployed 2026-12-07): the inline SVG made the site slow even standing still — homepage HTML 221→403KB, +430ms phone main thread, a noise texture drawn on every device. Now AVIF/WebP rendered by `npm run bake:meadow` from `components/sections/meadow/meadow-art.tsx` (edit the art there, re-bake, commit). Pixel-compared to the SVG at 5 widths: mean difference < 2/255, same grain. Phone drawing 305→24ms, HTML back to 230KB
- ~~Open: confirm the license of the "Brusha" artwork~~ moot: the meadow was removed 2026-12-10. on its 21st.dev page. 21st.dev's terms leave ownership with each component's author and restrict redistribution; the source is in `hero-prompts/` (git-ignored). Dallin chose to deploy first and resolve this after

## Built 2026-11-28 — deployed 2026-11-28 (`fd6b4f6`)

- **Booking everywhere:** a three-door chooser (free call · New Patient Package · follow-up) on the homepage, `/book` and the follow-up page; "Services & Pricing" nav menu lists both paid booking pages with prices; hero gains "Already decided? Book the New Patient Package"; footer links both
- **`/book/new-patient-package` and `/book/follow-up` redesigned** as sales pages: price and book-now in the hero, what's included as a timeline, a start-to-finish cost table, three package FAQs (FAQPage), a before-you-book checklist for returning patients
- **Package price $400** (first two visits), then $150 per visit — Dallin; verify now fails on "$300"
- **Side vines restored** sitewide (they had been scoped to the hero and effectively vanished)
- **Site audit** of all 38 pages at 375 and 1280: no horizontal scroll, broken images, missing alt text, sub-14px text or console errors. Fixed: undersized tap targets (wordmark, footer legal links, FAQ rows, article links, related chips, contact toggles), article body text that the colour rename had made forest, the article back-link overlapping its badge, the contact page's outdated three steps

## Built 2026-11-11 — deployed 2026-11-28 (`fd6b4f6`)

Still owed by Kim: confirm no quoted Google review was incentivized (OPEN-QUESTIONS).

- **Homepage rebuilt for conversion.** Hook first: at 375×812 the headline, subhead and gold booking button sit above the fold (button bottom 508px, was ~1,770px). Order: hero → trust strip → symptoms → how it works → Meet Kim → approach → Google reviews → FAQ accordion (+ FAQPage schema) → final CTA
- **Seven-token palette, 18px body text, one CTA vocabulary** sitewide ([09-DESIGN-SYSTEM.md](09-DESIGN-SYSTEM.md)). Gold means "book"; verify enforces it
- **Nav:** About · Services & Pricing · Learn ▾ · Quiz · Contact · Book free call; compact gold button beside the menu on phones; mobile sticky booking bar
- **Kim's 2026-11-11 emails:** follow-ups $150; package = lab order + two 60-min visits ~2½ months apart; package books directly (Healthie `271095`); based in Lehi (Lehi and South Jordan city pages swapped roles); her mission, values, philosophy, PMOS/metabolic scope and patient partnership on `/about` and `/services`; new headshot in the hero; her logo as the share image; WorldLink Part III marked complete
- **verify** 25 → 27 sections: "Calls to action" (no retired labels; gold only on booking links) and "Package timing"; colour and vine checks rewritten for the new system

## Shipped 2026-11-05

**Search Console going in** (3 months to ~2026-11-03): 21 clicks, 1.49K impressions,
position 37.8, 234 queries; 22 indexed / 21 not. 41 impressions in Google's
AI features (homepage 25, South Jordan 14). `/about` was **Crawled – currently
not indexed** since 2026-09-22 — the credentials page Google read and declined.

- **Kim's new pricing** — free call → $300 New Patient Package → $100 follow-ups; $200 / $950 / $75 retired, old booking URLs 308 to the package. Lab range and medication estimates published (Kim reversed the no-figures rule)
- **Prices render only from `lib/site.ts`** — verify fails on a hardcoded `$N` anywhere else, or on any retired figure
- **Full credentials** — education, CDCES, dated hormone training; `alumniOf` + degree/certification/license credentials in schema; "Worldlink" → "WorldLink" (verify enforces)
- **/about rebuilt** as a clinician profile; values grid removed; tic density 22.9 → 7.1
- **Phase 2 style rewrite** of the not-indexed pages: the five articles, `/bhrt-vs-hrt`, `/find-a-hormone-provider`, Lehi, vaginal dryness, `/symptoms`, `/book`. Substance unchanged except claims that broke the content standards, which were removed: a relief timeline ("within four to twelve weeks"), "It is treatable", "estrogen dominance", seed-oil and mattress-brand claims, a misdescribed KEEPS trial (citation dropped)
- **Stale "no lab figure is published" sentences** corrected on all five city pages
- **verify** gained "Editorial style" (rewritten pages ≤ 12 tics/1k words) — 25 sections

**Why not every page:** indexed pages earning impressions were left alone. And the
measurement does not support "AI slop blocks indexing" for the 16 *Discovered*
pages: Google has never fetched them, and before the rewrite the indexed pages
were *more* formulaic (median 17.6/1k) than the unindexed ones (15.5/1k). What
moves those is domain trust — directory listings, mentions, reviews.

## Shipped 2026-09-22

Branch `seo-pass-2026-09-22`.

- **Homepage** now opens with the canonical entity statement — it never named
  Kim Yadon in visible text before, only in image alt — and has a
  server-rendered "How does virtual hormone care with Kim work?" section:
  provider and licence, all prices, statewide coverage with city links, and the
  LabCorp / pharmacy / follow-up process. 792 → 1,243 words, all of it facts.
- **Hero** no longer claims BHRT helps "Metabolism & Weight Management", which
  contradicted the site's own weight page.
- **/about** H1 is "Meet Kim Yadon, FNP-C", and a new visible section links her
  NPI record and the Utah licence lookup. Both numbers previously existed only in
  JSON-LD.
- **Schema**: `MedicalWebPage.author` is the practice, `reviewedBy` is Kim — it
  had named her author on 18 pages she reviewed but did not write.
- **Next.js 16.2.2 → 16.2.12** for security advisories.
- **verify** gained "Entity facts on the page" (24 sections).

---

## Next — in order of what moves bookings

| # | What | Who | Notes |
|---|---|---|---|
| 1 | ✅ **Deployed** 2026-09-22 | Dallin | Verified in production: 39/39 URLs 200, 21 new `lastmod` dates, Healthie embed intact |
| 2 | ✅ **Indexing requested** for all 10 below, 2026-09-22 | Dallin | Search Console → search bar at the top ("Inspect any URL…") → paste the **full** URL → Enter → **Request indexing**. ~10 per day. A bare path like `/services` returns "URL not in property". Order: `https://bhrtwithkim.com/` ✅ requested 2026-09-22, then `https://bhrtwithkim.com/services`, `https://bhrtwithkim.com/about`, `https://bhrtwithkim.com/service-areas/salt-lake-city`, `https://bhrtwithkim.com/service-areas/draper`, `https://bhrtwithkim.com/bhrt-cost-utah`, `https://bhrtwithkim.com/faq`, `https://bhrtwithkim.com/service-areas/sandy`, `https://bhrtwithkim.com/service-areas/south-jordan`, `https://bhrtwithkim.com/symptoms/menopause-fatigue` |
| 3 | ✅ **GBP description + services** submitted 2026-09-22 | Dallin | Confirm both publish within a day or two |
| 4 | **Reviews — stop the review-for-free-session offer, then ask every patient with nothing attached** — raised with Kim verbally and by email 2026-09-22 | Kim | ⚠️ **Live issue, found 2026-09-22:** Kim currently gives a free first session to anyone who leaves a review. Google's Maps policy prohibits "free goods and/or services in exchange for posting any review" (removal of reviews, feature limits, account disabling); the FTC permits sentiment-neutral incentives only if the review discloses them. Stop the offer; do not ask anyone to delete existing reviews. Rules in [08-LOCAL-GBP.md](08-LOCAL-GBP.md#reviews--the-highest-priority-local-task) |
| 5 | **Health directories** — Healthgrades, WebMD Care, Vitals, Doximity | Dallin | Reopened 2026-09-22 (Dallin had not ruled them out). Fields pre-written in [12-CITATIONS.md](12-CITATIONS.md) |
| 6 | **NPPES practice location** | Kim | The federal NPI record lists her practice location as **Riverton** (mailing: South Jordan), last updated 2024-01-12. GBP says South Jordan. If Riverton is stale, Kim updates it at nppes.cms.hhs.gov — it is the government record `sameAs` points at |
| 7 | ✅ "How did you hear about Kim?" added to the Healthie intake form | Kim | Done 2026-09-22 (per Dallin). Pool its answers with the contact form's when reviewing sources |
| 8 | Re-check "Discovered – currently not indexed" | Dallin | ~2026-10-05. See [13-INDEXING.md](13-INDEXING.md#if-the-number-has-not-moved) |

### Next — from 2026-11-05

| # | What | Who |
|---|---|---|
| A | ✅ **WorldLink provider directory listing** — live, URL recorded 2026-11-28 in `SITE.provider.worldLink.directoryUrl`; links back to bhrtwithkim.com. See [12-CITATIONS.md](12-CITATIONS.md#2b-worldlink-medical-provider-directory--the-fix-for-ai-cant-find-her-training) | Dallin |
| B | **Healthie:** create the New Patient Package offering ($300) and send its id → set `OFFERINGS.newPatient.id`; set follow-up offering 258962 to $100; retire 258961 and 258966 | Kim |
| C | ✅ WorldLink Part III marked complete (2026-11-28) | Dallin / Claude |
| D | **GBP services:** if "Initial Consultation — $200" was added, change it to "New Patient Package — Fixed $400" and add "Follow-Up Visit — Fixed $150" (prices as of 2026-11-28) | Dallin |
| E | **Request indexing** for `/about`, `/services`, `/bhrt-cost-utah`, `/book/new-patient-package` once deployed (full URLs) | Dallin |
| F | Ask Kim whether `Welcome50` / `ComprehensivePackage500` should be retired — both reference offerings that no longer exist | Dallin |

### Decisions waiting on data

- **An Ogden / northern Utah page.** "bhrt ogden" had 9 impressions with no page.
  The `/service-areas` hub and the homepage already name Ogden in prose. Build a
  dedicated page only if the demand persists once the hub is indexed — and only
  with a genuinely distinct angle, per the doorway rules in
  [02-KEYWORD-MAP.md](02-KEYWORD-MAP.md#the-doorway-page-line). A page that can't
  answer a question the other five don't should not exist.
- **Next.js 16.3.x.** Two advisories remain against 16.2.12, neither reachable
  here (Windows-hosted RCE; Image Optimization RCE via AVIF — no AVIF sources, no
  `remotePatterns`). Move to 16.3.x on its own branch, not bundled with content.

### Do not

- **Build a "best of" / review site that lists Kim.** A business-controlled site
  presented as independent reviews of its own category is prohibited outright by
  the FTC's rule on fake reviews, [16 CFR 465](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465),
  with civil penalties per violation. Disclosing ownership makes it legal and
  worthless — AI systems and Google weight *independent* sources.
- Bing Webmaster Tools or Bing Places — Dallin: "nobody uses bing."
- Trade anything of value for a review. See [08-LOCAL-GBP.md](08-LOCAL-GBP.md).

---

## Still blocked on a decision

| Item | Blocks | Owner |
|---|---|---|
| MailerLite account | The email *sequence*. Capture already works — leads reach Kim's inbox | Dallin |
| Sending domain + SPF/DKIM/DMARC | First send | Dallin |
| PO box / virtual address | First send (CAN-SPAM) | Dallin |
| Lead magnet | Email 1 | Dallin |
| `NEXT_PUBLIC_META_PIXEL_ID` | Paid ads. Verify zero health data in payloads and that it never fires on `/symptoms/*` | Dallin |
| Menopause Society (MSCP) certification | Nothing today — a real credential ChatGPT steers people toward | Kim |

---

## Definition of done — what is still open

- [ ] Sitemap-listed pages indexed (20 of 39 on 2026-09-21)
- [ ] GBP description, services and photo confirmed
- [ ] 10+ Google reviews
- [ ] "How did you hear about Kim?" live in Healthie
- [ ] Mobile LCP under 2.5s on a real device (Speed Insights has real-user data)
- [ ] Email: test send lands in Gmail Primary; SPF/DKIM/DMARC verified
- [ ] Pixel verified firing with **zero** health data
- [ ] Real-browser accessibility pass: keyboard focus, tap targets, `axe`
