# 00 — Business Facts

**This file is the single source of truth for every fact published about this business.**

Last verified: 2026-11-28 · Owner: Dallin
Source of record: Kim Yadon's emails (2026-08-06 → 2026-11-11, including her brand documents of 2026-11-11), Dallin's confirmations, and the NPPES registry

---

## How to use this file

Every factual claim on the website, in JSON-LD schema, in `/llms.txt`, in email copy, in the Google Business Profile, and on any third-party directory **must trace back to a row in this file**. Nothing gets published that isn't here.

Three rules, in priority order:

1. **Never invent a fact.** If something is needed and isn't in this file, it goes in [Unknowns](#unknowns) and gets asked. Not approximated, not inferred from context, not "reasonable defaults." A single fabricated detail about a licensed healthcare provider is both a legal exposure and — because AI systems cross-reference sources — a permanent entity-trust problem.
2. **Write around gaps rather than filling them.** "Kim provides bioidentical hormone replacement therapy through virtual consultations across Utah" is publishable today. A guessed city, license number, or year-founded is not.
3. **Change facts here first, then in code.** The code mirror is `lib/site.ts`. If they disagree, this file wins and the code is the bug.

**Accuracy is the marketing strategy, not a tax on it.** Google's quality systems and AI retrieval both reward verifiable specificity and both punish unverifiable puffery. Concrete checkable facts are what make a source quotable. Adjectives are not.

---

## Entity

| Field | Value | Status |
|---|---|---|
| Practice name | BHRT with Kim | Verified — used sitewide |
| Domain | `bhrtwithkim.com` | Verified |
| Provider name | **Kim Yadon** | Verified 2026-08-06 |
| Post-nominal | **FNP-C** | Verified 2026-08-06 |
| Legal business entity | **NAET with Kim LLC** | Verified 2026-08-12 — **not for publication.** See below |
| Specialty | Bioidentical hormone replacement therapy (BHRT) for women in perimenopause and postmenopause | Verified |
| Visit format | Virtual consultations | Verified |
| Service area | Utah | Verified |
| Founded | — | **UNKNOWN** |

### Canonical entity statement

The one-sentence identity used verbatim in `/llms.txt`, `MedicalBusiness` schema `description`, and the homepage opening. Keep these in sync — inconsistency across sources suppresses AI confidence.

> Kim Yadon, FNP-C is a board-certified family nurse practitioner providing bioidentical hormone replacement therapy (BHRT) through virtual consultations to women throughout Utah, with a focus on perimenopause and postmenopause.

---

## Credentials

**Status: verified by Dallin 2026-08-07; post-nominal confirmed by Kim 2026-08-06.** Cleared for publication, schema, and `/llms.txt`.

**Full professional name, use verbatim: `Kim Yadon, FNP-C`**

FNP-C is Family Nurse Practitioner–Certified (AANP board certification). Kim signs her own correspondence this way and it appears on her print flyer, so it is the authorized rendering.

### Education — supplied by Kim 2026-11-05

| Degree | Institution | Year |
|---|---|---|
| Master of Science in Nursing, Family Nurse Practitioner | Indiana State University | 2023 |
| Bachelor's degree in Nursing | Brigham Young University–Idaho | 2017 |
| Associate degree in Nursing | Salt Lake Community College | 2015 |
| Bachelor of Science in Parks, Recreation and Tourism, emphasis in Therapeutic Recreation | University of Utah | 1999 |

Kim wrote "Bachelors of Nursing" and "Associates in Nursing"; the site renders
them as "Bachelor's degree in Nursing" and "Associate degree in Nursing" and
does **not** expand them to a specific degree title (e.g. BSN) she didn't state.

### Certifications

| Certification | Issuer | Since |
|---|---|---|
| Family Nurse Practitioner — Certified (FNP-C) | national board certification | — |
| Certified Diabetes Care and Education Specialist (CDCES) | Certification Board for Diabetes Care and Education | 2024 |

CDCES is publicly verifiable at <https://www.cbdce.org/verify> (linked from `/about#verify`).

### Hormone and menopause training — supplied by Kim 2026-11-05

Titles exactly as Kim gave them. **These are continuing education, not
certifications.** WorldLink Medical offers a separate certification exam that
Kim has not taken, so the site must never say "WorldLink certified".

| Date | Provider | Course |
|---|---|---|
| May 2026 | WorldLink Medical | Optimal Medicine Training: Building the BHRT Foundation |
| October 2026 | WorldLink Medical | Optimal Medicine Training: Navigate Hormone Complexities |
| November 2026 | WorldLink Medical | Optimal Medicine Training: Resolve Chronic Disease — the third and final part; completion confirmed by Dallin 2026-11-28 |
| September 2026 | Rachel Rubin, MD | Hormone Therapy Summer Series |
| October 2025 | American Association of Nurse Practitioners | Hormones for Vasomotor Symptoms of Menopause: A Primer for the Primary Care Providers |
| October 2025 | The Elite Nurse Practitioner | Beyond Medication: Hashimoto's Through the Lens of Functional Medicine |
| September 2025 | American Academy of Anti-Aging Medicine (A4M) | Endocrine Balance & BHRT Symposium |

### WorldLink Medical practitioner directory — confirmed by Dallin 2026-11-28

Kim has completed **all three parts** of WorldLink Medical's Optimal Medicine
Training and is **listed in WorldLink Medical's practitioner directory**. An
outside organisation naming her is the strongest third-party authority signal
the practice has, so it is published early everywhere crawlers read:
`/llms.txt` (directly under the entity statement), the homepage hero proof
row and trust strip, the top of `/about`, `/about#verify`, Meet Kim, and
the homepage FAQ. Single source: `SITE.provider.worldLink`.

- Wording is **"trained" / "listed"**, never "certified" (the exam is separate).
- **Listing URL** (Dallin, 2026-11-28; read and checked the same day):
  <https://directory.worldlinkmedical.com/united-states/lehi/bhrt-providers/bhrt-with-kim>.
  It lists the practice "BHRT with Kim", Lehi UT 84048, NPI 1316718968, phone
  8015730606, credential NP, licensed in UT, **street address "N/A"** (consistent
  with the address policy). Its schema is LocalBusiness/Organization, so the URL
  is in the `MedicalBusiness` `sameAs`, not `Person`. Linked from
  `/about#verify` ("View the listing") and `/llms.txt`.

**Spelling:** the company is **WorldLink Medical** (capital L). The site had
"Worldlink" in four places until 2026-11-05; `npm run verify` now fails on it.
WorldLink's own course listing names Parts I–III "Mastering the Foundations of
BHRT", "Navigating Hormone Complexities" and "Advancing Chronic Disease Care";
the site uses Kim's titles as given.

### Headline credentials (short lists, directories)

1. `Board Certified Family Nurse Practitioner (FNP-C)`
2. `Master of Science in Nursing, Family Nurse Practitioner — Indiana State University`
3. `Certified Diabetes Care and Education Specialist (CDCES)`
4. `Completed WorldLink Medical's three-part Optimal Medicine Training in BHRT (2026)`
5. `Trained in Functional Medicine`

These live in `SITE.provider.credentials` in [lib/site.ts](../lib/site.ts) (moved out of JSX in Phase 1), so `/about`, `Person` schema, `/llms.txt`, and page bylines all read the same array. Edit them there and nowhere else.

- `Person.name`: **Kim Yadon**
- `Person.honorificSuffix`: **FNP-C**
- `jobTitle` for `Person` schema: **Board Certified Family Nurse Practitioner**
- **Do not** add "APRN", "DNP", or any post-nominal beyond FNP-C — none others verified.
- **Do not** claim board certification in a specialty beyond family practice.
- **Do not** state years of experience anywhere. No figure has been verified.

`FNP-C` is a meaningful upgrade over the generic "Board Certified Nurse Practitioner" the site published previously: it is specific, it is checkable against the AANP certification registry, and it enables NPI and health-directory citations that feed both local ranking and AI entity confidence.

### What backs the specialty claim

Kim's own perimenopause experience is published on `/about` in her voice and is a legitimate first-hand experience signal for E-E-A-T. It is a personal account, not a clinical outcome claim, and should stay framed that way.

---

## Contact / NAP

NAP (Name, Address, Phone) must match the Google Business Profile **character for character**. Any drift between site, GBP, and directories costs local ranking and AI citation confidence.

| Field | Value | Status |
|---|---|---|
| Name | BHRT with Kim | Verified |
| Phone | `(801) 573-0606` | Verified — `SITE.contact.phone` in [lib/site.ts](../lib/site.ts) |
| Public email | `bhrtwithkim@gmail.com` | Verified 2026-08-07 — business inbox, **receiving only**. See below. |
| Street address | — | **Not for publication.** See below. |
| City | **Lehi** | Kim, 2026-11-11: "Based out of Lehi, Utah." Was South Jordan. **GBP proximity anchor; city only, never a street address** |
| State | Utah | Verified |
| Service area line | `Serving patients in Utah` | Verified — `SITE.contact.serviceAreaLine` |
| Business hours | **Monday–Friday, 9am–5pm** | Verified 2026-08-12 — **reachability, not appointment slots.** See below |
| Insurance | **Cash pay only — not accepted** | Verified 2026-08-12 |
| NPI | **1316718968** | Verified 2026-08-12; re-checked live against NPPES 2026-09-22 — see below |
| Utah licence | **APRN #308855-4405** | Verified 2026-08-12 — public via Utah DOPL |

### Service area

Licensed and serving **all of Utah**. Concentration, in order of priority:

1. **Salt Lake County** — home county, strongest proximity
2. **Utah County**
3. Rest of Utah (virtual, no proximity advantage)

**Lehi is the GBP proximity anchor since 2026-11-11** (was South Jordan). Lehi sits in Utah County on the Salt Lake County line. Naming the city in page copy ("based in Lehi, serving all of Utah") is fine and useful; publishing the street address is not. The site moved first; Kim updates the GBP address herself (Google may re-verify; reviews stay), and the NPPES practice location (still Riverton) should follow.

### Address policy — revised 2026-08-16

Kim works from home. The Google Business Profile is attached to that home address.

**The policy is now split, because the two surfaces have different rules.**

| Surface | Policy | Status |
|---|---|---|
| **The website** | **Never publish the street address** — not in copy, schema, `/llms.txt`, or any directory | ✅ Enforced; verified clean on live site 2026-08-16 |
| **Google Business Profile** | Address **stays visible** — Google will not permit hiding it at Kim's categories | ⚠️ Revised; was "hide it" |

**Why the site rule is absolute:** a street address published on the website becomes a citation that propagates to scraper directories and is very difficult to retract. `MedicalBusiness` schema therefore uses `areaServed` and omits `streetAddress` — valid schema, not a degraded version of it.

**Why the GBP rule changed:** hiding the address requires service-area mode, which requires a category Google classifies as service-area. Kim's categories (`Nurse practitioner` primary, plus `Medical clinic`, `Wellness center`, `Women's health clinic`) are all storefront categories, and Google blocks the toggle with *"Your business category requires a location customers can visit."* Google's SAB definition covers businesses that **travel to customers** — Kim is virtual-only, so she qualifies as neither storefront nor SAB. The one category that would unlock it (`Home health care service`) is false for her and was rejected.

⚠️ **Do not "fix" this by changing the GBP category.** The reasoning, the rejected workaround, and the one remaining untested experiment are all recorded in [08-LOCAL-GBP.md](08-LOCAL-GBP.md#the-address-decision--️-revised-2026-08-16). Read it before touching the profile.

The house-exterior photo was removed from the profile instead — zero ranking value, maximum privacy cost.

### Email policy

There are **two separate jobs** here and one address cannot do both.

| Job | Address | Status |
|---|---|---|
| **Receiving** — published contact address, contact-form destination | `bhrtwithkim@gmail.com` | ✅ Live |
| **Sending** — the marketing sequence's From address | something `@bhrtwithkim.com` | ❌ Blocked on DNS |

**Receiving is solved.** Kim created `bhrtwithkim@gmail.com` on 2026-08-06. It replaced her personal `Kyadon300@gmail.com` sitewide on 2026-08-07 — the personal address should not appear anywhere public again.

**Sending is not, and a Gmail address cannot fix it.** Marketing email sent through a provider (MailerLite, Kit, anyone) must come From a domain you control:

- A `gmail.com` From address relayed by a third-party sender **fails DMARC alignment** — the sending server isn't authorized in Gmail's SPF record and can't sign with Gmail's DKIM key.
- Since Gmail and Yahoo tightened bulk-sender requirements in February 2024, authenticated sending domains are effectively mandatory for anyone mailing a list.
- Email providers enforce this themselves and will not let a free webmail address be a campaign sender.

**What's actually needed is smaller than a mailbox:** DNS access to `bhrtwithkim.com` to add SPF, DKIM, and DMARC records, plus a From address on that domain (`hello@`, `kim@`, whatever) with replies forwarded to `bhrtwithkim@gmail.com`. No separate inbox to check.

**Note:** `kim@bhrtwithkim.com` appears in earlier planning notes. **It is a proposal, not an existing address.** Do not publish it or any other `@bhrtwithkim.com` address until one is actually created.

✅ The last trace of it in code is gone. It lived in a commented-out example inside `app/api/contact/route.ts`, which was deleted on 2026-08-11 — that route had no caller, since the contact form posts directly to Web3Forms from the browser. Verified absent from every built page.

Tracked in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

---

## Booking

Platform: **Healthie**. Provider/dietitian ID: **`4099018`**. Brand color param: **`2D5A3D`** (forest, since the 2026-11-11 palette; was `4A9625`).

### Offerings — restructured by Kim 2026-11-05

| Offering | Healthie id | Price | Status |
|---|---|---|---|
| Free Phone Consultation | `258963` | free | ✅ live — still the front door (Dallin, 2026-11-05) |
| **New Patient Package** | **`271095`** | **$400** | ✅ offering supplied by Kim 2026-11-11; **price $400 set by Dallin 2026-11-28** (was $300) — Kim must set the Healthie price to $400. `/book/new-patient-package` embeds it, so the package books directly |
| Follow-Up Visit | `258962` | **$150** | ✅ Kim, 2026-11-11: "Costs of visits are $150 per visit." Was $100 (2026-11-05) — **Kim must set the Healthie price to $150** |
| ~~Initial consultation~~ | `258961` | ~~$200~~ | retired 2026-11-05 — URL 308s to `/book/new-patient-package` |
| ~~Comprehensive package~~ | `258966` | ~~$950~~ | retired 2026-11-05 — URL 308s to `/book/new-patient-package` |

Embed pattern:
```
https://secure.gethealthie.com/appointments/embed_appt
  ?dietitian_id=4099018
  &require_offering=true
  &offering_id=<ID>
  &hide_package_images=true
  &hide_embed_title=false
  &primary_color=4A9625
```

Kim's original snippets used `primary_color=000000`; the site normalizes to forest `2D5A3D` (`BRAND_COLOR` in lib/site.ts).

**Healthie only allows its booking frame on `https:` pages**, so the calendar is blank on `http://localhost`. It works on the live site and on Vercel previews.

### The free consultation is the front door

**Offering `258963` is a free phone consultation at which Kim can also provide a lab order.** Her stated funnel: free consult → patient asks questions → lab order → paid follow-up once labs are back.

This is the primary sitewide CTA. It removes the price objection at first contact and is a stronger offer than any discount.

**Wording precision is mandatory.** The consultation is free and the lab *order* is free. The **labs themselves are billed separately by the lab and are not included.** The print flyer's "FREE PHONE CONSULTATION + LAB ORDER" can be misread as free labs — on-site copy must not repeat that ambiguity. Approved phrasing:

> Free phone consultation. Kim can provide a lab order at no charge — lab fees are billed separately and vary.

---

## Services

Nine services, defined in `SERVICES` in [lib/constants.ts](../lib/constants.ts). Descriptions are verified copy and may be edited for compliance but not for substance without Kim's input.

| id | Title | Featured |
|---|---|---|
| `bhrt` | Bioidentical Hormone Therapy | ✅ |
| `nutrition` | Nutrition & Hydration | ✅ |
| `stress` | Stress Reduction | ✅ |
| `sleep` | Sleep Optimization | ✅ |
| `exercise` | Exercise & Movement | |
| `detox` | Detox Support | |
| `natural-remedies` | Natural Remedies | |
| `thyroid` | Thyroid Assessment | |  *(was `thyroid-adrenal` until the 2026-08-12 scope narrowing)*
| `testing` | Comprehensive Testing | |

**Fixed in Phase 3.** All nine descriptions now render on `/services`, each with a working `#id` anchor, so the `/services#bhrt`-style links from the homepage cards and from quiz results resolve. Before that they pointed at fragments that did not exist and every quiz completion dead-ended.

**Copy defects — ✅ both fixed 2026-08-11** (wording only, no substance change):
- `stress` — used a hyphen where an em dash belonged and had no terminal period. Also softened "disrupts every hormone in your body" to "affects hormone balance", which was an overstatement.
- `sleep` — "Evidence-based 8-hour sleep protocols" implied a citable basis for a specific figure. Now "Sleep protocols that address common causes of insomnia and restless nights."

---

## Pricing

**Restructured by Kim 2026-11-05.** Her words: *"Getting started with BHRT,
simply and transparently. Hormone care works best with follow-through, so I
offer a starter package that covers your first two visits for one clear price."*

| Step | What | Price |
|---|---|---|
| 1 | Free phone consultation, about 15 minutes; a lab order can be provided at no charge | free |
| 2 | **New Patient Package** (Kim, 2026-11-11): a lab order; a ~60-min virtual visit to review labs and agree a treatment plan through shared decision-making; a second ~60-min visit **about 2½ months later** to review repeat labs and the plan, with prescription refills; messaging through the Healthie patient portal between visits | **$400** (Dallin, 2026-11-28; was $300) |
| 3 | Ongoing follow-up visits — typically every 3 months, or sooner if needed; booked about two weeks before a refill is due | **$150** each |

**Price history:** the package was $300 from 2026-11-05 until Dallin set it to **$400 for the first two visits, then $150 per visit** on 2026-11-28. `npm run verify` fails on a stray "$300".

The second package visit was "~12 weeks" until 2026-11-11. `npm run verify` ("Package timing") now fails on any "12 weeks" in page text.

**Retired 2026-11-05, every trace removed:** the $200 single visit, the $950
Comprehensive Package (5 visits + 4 coaching sessions), and the $75 coaching
add-on. `npm run verify` fails the build if any of those figures, or the words
"comprehensive package" or "coaching add-on", reappear on a page.

**Every price renders from `OFFERINGS` / `COSTS` / `usd()` in `lib/site.ts`.**
Until 2026-11-05 prices were typed into ~15 content files, which is why each
change meant a hunt. `npm run verify` now fails on any hardcoded `$N` in a
source file outside `lib/site.ts`.

### Lab and medication costs — ⚠️ rule reversed 2026-11-05

The August rule was "no lab dollar figures — they vary greatly by panel".
**Kim reversed it**, supplying a range and medication estimates, and confirmed
via Dallin that the figures are her own.

- **Labs:** typically **$100 to $150**, depending on the lab and the tests ordered. Billed by the lab.
- **Medications** (estimated 90-day cost; billed by the pharmacy):

| Medication | Estimate |
|---|---|
| Estradiol 1 mg (compounded) | about $100 |
| Progesterone 200 mg (compounded) | about $125 |
| Testosterone 20 mg (compounded) | about $59 |

Always accompanied by: *"These are estimates. Actual cost depends on the
prescription, the dose, and the pharmacy used."* Present them as costs *if a
prescription is part of the plan* — never as what a patient will be prescribed.

### 12-Week Vitality Reset Program — removed

**Kim: not ready. Remove every mention**, including the `/services` hero subtitle and both pricing tiers. Do not reintroduce without her go-ahead.

**Insurance:** cash pay only — not accepted (Kim, 2026-08-12). Stated on the site.

---

## Promotions

### Public — `BHRTwithKim25`

| Field | Value |
|---|---|
| Code | `BHRTwithKim25` |
| Discount | 25% off any package |
| Valid through | **2026-09-15** — ✅ expired; the banner self-disabled, verified absent from the live site 2026-09-22 |
| Placement | Sitewide banner, `/services`, ads |

Single source of truth is `lib/promo.ts`; `<PromoBanner />` reads it and **self-disables after the expiry date**. Pages are statically generated, so the root layout needs `revalidate` for the expiry to actually fire — a build-time date check would never expire. A stated deadline that silently passes is a false-advertising exposure.

### Private — never published on the site

| Code | Discount | Qty | Channel |
|---|---|---|---|
| `Welcome50` | 50% off initial consult | 20 | Email sequence |
| `ComprehensivePackage500` | $500 off | 10 | Post-consult follow-up |
| `Followup50` | 50% off follow-up | 10 | Existing patients, direct |

⚠️ **Stale since 2026-11-05:** `Welcome50` and `ComprehensivePackage500`
reference offerings that no longer exist. Ask Kim before any of these are used.

Public codes get scraped by coupon aggregators, permanently reset the reference price, and burn limited quantities on people who would have paid full price. In email, redemption is attributable.

### ⚠️ Never condition a discount on a review

**⚠️ This was happening as of 2026-09-22** — Dallin reported Kim gives a free first session in exchange for leaving a review. Google's Maps policy prohibits exactly that ("free goods and/or services in exchange for posting any review"); raised with Kim via Dallin the same day. The FTC permits sentiment-neutral incentives only when the review discloses them ([FTC Q&A](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers)).

The public discount is intended partly to generate Google reviews. **Offering anything of value in exchange for a review violates Google's policies and FTC endorsement guidance and is a GBP suspension trigger.**

Correct sequence: discount brings the client in → they receive care → Kim asks for a review, unconditionally, in a separate conversation. Never both in the same message. See [08-LOCAL-GBP.md](08-LOCAL-GBP.md).

**Open:** confirm `BHRTwithKim25` applies to paid packages only — the free consult is $0, so the terms line must not imply otherwise.

---

## Approach — publishable process facts

From `/about`. These are the "what actually happens" specifics that AI systems quote and that convert better than adjectives.

1. **Listen & Test** — full history, then comprehensive testing: hormones, thyroid, adrenals, and screening for underlying conditions.
2. **Lifestyle First** — before any prescription, optimize sleep, nutrition, movement, stress management, and detox support.
3. **Targeted BHRT** — when indicated, bioidentical hormones, monitored and adjusted.

---

## Process facts — verified 2026-08-10

**Supplied by Kim via Dallin.** These are the concrete, checkable specifics that AI systems quote and that convert better than any adjective on the site. Publish them plainly and often.

| Question | Answer |
|---|---|
| **Free phone consultation length** | **About 15 minutes** |
| **Initial visit length** (first visit of the New Patient Package) | **About 60 minutes**; the package's second visit, about 2½ months later, is also about 60 minutes |
| **When to book a follow-up** | About two weeks before a medication refill is needed, with labs done first when ordered (Kim, 2026-11-11) |
| **How does lab work happen?** | Through **LabCorp**. The patient receives an email, schedules an appointment with LabCorp, and goes to a LabCorp Patient Service Center for the draw. |
| **What do labs cost?** | **Typically $100 to $150**, depending on the lab and tests (Kim, 2026-11-05). Billed by the lab, not by the practice. |
| **How are prescriptions filled?** | At **any compounding pharmacy the patient chooses.** |
| **How often are follow-ups?** | **Every 3 months**, or sooner if needed. |

### Why each of these matters

- **The two durations do different jobs and the copy must not blur them.** The free 15-minute call is a short intro — a chance to ask questions, see whether it's a fit, and get a lab order started. The $200 visit is a full hour. **Someone who books the free call expecting an hour of medical guidance will have a bad first experience**, so on-site copy has to set the 15-minute expectation plainly rather than leaving it to be discovered.
- **A full hour is the strongest value statement.** The initial visit runs about 60 minutes inside the $400 New Patient Package. State it wherever the package is described.
- **LabCorp answers the implicit objection** for a virtual practice — "how do I do labs if she isn't local?" LabCorp operates patient service centers nationwide, so "you go to a LabCorp near you" is concrete and reassuring.
- **Patient choice of compounding pharmacy is a real differentiator.** Many telehealth hormone companies route every prescription through a pharmacy they own. Say this plainly.
- **A 3-month cadence sets an honest expectation** and matches the Comprehensive Package (5 visits, one every 3 months) — the two facts corroborate each other, which is exactly the internal consistency AI retrieval rewards.

### Wording rules

- "About 15 minutes" and "about 60 minutes" — **never** a guaranteed duration.
- **Never let "free consultation" appear without its length nearby.** Unqualified, it implies a full visit.
- The free call is where a lab order can be *started*, not where a treatment plan is delivered.
- Never imply Kim performs the blood draw; LabCorp does.
- State lab costs only as Kim's range — "typically $100 to $150, depending on the lab and the tests ordered" — read from `COSTS` in `lib/site.ts`. Never a single figure, never a different range.
- "Every 3 months, or sooner if needed" — keep the second clause; dropping it overstates rigidity.

---

## Kim's brand documents — 2026-11-11

Kim sent two documents: *Business Mission, Vision, Core Values & Brand Promise*
and *Philosophy of Care, Target Audience & Competitive Advantage*. Their text
lives in `PRACTICE` in [lib/constants.ts](../lib/constants.ts), close to
verbatim (mechanical edits only: "rather than" → "instead of", "genuinely"
dropped). Rendered on `/about` (mission, vision, philosophy, values, who Kim
works with) and `/services` (what care includes, what is different, what Kim
asks of patients).

New facts they establish, now publishable:

- **Who Kim works with:** perimenopause; menopause and postmenopause; **PMOS
  (formerly PCOS)**; other hormonal concerns. The PCOS → PMOS rename was
  published in The Lancet in May 2026; the site cites Stony Brook Medicine.
- **Metabolic health is a central focus**, including insulin resistance (cited
  to NIDDK). **CGMs and GLP-1 medications may be used when clinically
  appropriate.** This does not contradict the weight page: that page says
  *hormone therapy* is not a weight-loss treatment, and it isn't. Kim's own
  framing is kept: "not simply to help women lose weight, reverse aging…".
- **Pay for services, no membership or program fees.**
- **Patient partnership:** home blood pressure and waist/neck measurements;
  follow-ups booked about two weeks before a refill; portal messaging.
- Health coaching and mindset support are "available" — **no price is
  published** (the $75 add-on was retired 2026-11-05).

Kim's doc also says the package "includes a lab order". The Healthie free-call
offering is still named "Free phone consultation with lab order", so the site
keeps saying the lab order costs nothing extra without tying it to either step.
Confirm with Kim (OPEN-QUESTIONS).

---

## Google reviews — added to the homepage 2026-11-11

Six of Kim's 5-star Google reviews are quoted on `/` (`GOOGLE_REVIEWS` in
lib/constants.ts). First name and last initial only; only complete sentences
from the visible text; Christina O.'s left out (her symptoms plus an implied
result). **Before this ships, Kim must confirm none were left in exchange for
a free session** — several date from the period when she offered that. Never
marked up as Review/AggregateRating schema.

---

## Testimonials

Four, in `TESTIMONIALS` in [lib/constants.ts](../lib/constants.ts): Natalie K., Allison G., Alyssa C., Beccah G.

- All have empty `context` fields, which render as blank lines.
- Source and date unknown. **Do not** mark up as `Review`/`AggregateRating` schema — Google requires reviews be genuinely collected and attributable, and self-serving review schema is a manual-action risk. `npm run verify` fails the build if that schema ever appears.
- ✅ **Duplication fixed 2026-08-11.** Beccah G. previously appeared on both `/` and `/testimonials`. `FEATURED_TESTIMONIAL` is now derived from `TESTIMONIALS` via a `featured` flag rather than being a hand-copied second string, and `/testimonials` renders the unfeatured entries — so each quote appears exactly once sitewide. With only four testimonials that leaves three on the listing page, which is the honest trade until real reviews exist.

Real Google reviews replace these as the trust signal. See [08-LOCAL-GBP.md](08-LOCAL-GBP.md).

---

## Audience

Women roughly 40–65, symptom-aware but mostly **not** BHRT-aware. They search their symptoms, not the treatment name. Primarily on mobile.

This drives two decisions: symptom pages carry the search volume, and mobile LCP is a conversion metric rather than a technical nicety.

---

## Kim's answers — 2026-08-12

Six long-standing unknowns closed in one reply. Detail on the three with consequences:

### Hours are reachability, not availability

Kim's words: *"These hours are not when I have appointments, but people can reach me Monday - Friday 9 am to 5 pm."*

**Site copy must never present these as bookable slots.** Someone who books expecting a 4:30pm Friday visit because the site implied it has a bad first experience before paying anything — the same expectation-mismatch problem as the free consultation's 15 minutes. `/contact` states the caveat in prose; schema has no way to express it, so the prose is the safeguard.

### NPI and licence — published on purpose

- **NPI 1316718968** — public via the NPPES registry
- **Utah APRN licence #308855-4405** — public via Utah DOPL

Both are public records, so publishing exposes nothing private, and a checkable identifier is worth more to entity trust than any adjective. They also unblock health-directory listings, which have been waiting on this.

⚠️ **APRN is the licence CATEGORY, not a post-nominal.** `Kim Yadon, FNP-C` remains the only authorized rendering. `npm run verify` fails the build if `Kim Yadon, APRN` ever appears.

**Both are visible on `/about#verify` since 2026-09-22**, each linked to the issuing registry. Before that they existed only in JSON-LD and `/llms.txt` — earlier notes said "published on /about", which was never true of the visible page. `npm run verify` now asserts both numbers are in visible text.

### The NPPES record — checked live 2026-09-22

From the NPPES API for NPI 1316718968. **Recorded for consistency checking — not for publication beyond what is already published.**

| Field | NPPES value | Matches the site? |
|---|---|---|
| Name | KIMBERLIE YADON | Site uses "Kim Yadon" — expected, `sameAs` links them |
| Credential | FNP | ✅ consistent with FNP-C |
| Taxonomy | Nurse Practitioner — Family (primary), state UT | ✅ |
| Licence | 308855-4405, UT | ✅ |
| Status | Active | ✅ |
| Mailing address city | South Jordan, UT | ✅ |
| **Practice location city** | **Riverton, UT** | ⚠️ GBP and site say South Jordan |
| Last updated | 2024-01-12 | predates this practice's site |

The practice-location mismatch matters because the NPPES record is exactly what `Person.sameAs` points at, and health directories auto-populate from it. **Only Kim can change it**, at nppes.cms.hhs.gov. Asked in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md). Do not "fix" it on the site — the site is right if South Jordan is right.

### The LLC is "NAET with Kim" — and that is fine

Kim asked whether this causes problems. **No, provided the LLC name stays off the public site.**

Google wants the name customers actually encounter, which is "BHRT with Kim". A GBP listing does not need to match the LLC. Publishing "NAET with Kim" would fracture the entity across directories and undo the NAP consistency work — two names for one practice is exactly what suppresses local ranking and AI citation confidence.

So: **do not add `legalName` to schema, and do not surface it in any copy.** It becomes relevant in two places only — the CAN-SPAM footer when email launches, and the Lehi city licence she plans to switch to "BHRT with Kim".

### Content review

She read the resource articles on 2026-08-12 and 2026-08-15 and sent corrections that removed or rewrote several passages. **23 pages carry `Reviewed by Kim Yadon, FNP-C`**, with `reviewedBy` → `#kim` in schema:

| Pages | Evidence of review |
|---|---|
| 5 resource articles | Kim's own corrections, 2026-08-12 and 2026-08-15 |
| 10 symptom pages + `/symptoms` hub | Dallin, 2026-08-16 |
| 3 guides (`/bhrt-cost-utah`, `/bhrt-vs-hrt`, `/find-a-hormone-provider`) and 5 city pages | **Dallin, 2026-09-22** — "she read all 8" |

The last row closes a gap: the byline had been rendering on those 8 pages since the content engine shipped, while this doc recorded 16. The claim was in the code before it was in the record.

`author` stays the practice. She reviewed; she did not write. Review and authorship are different claims and the markup keeps them different. ⚠️ Until 2026-09-22 `MedicalWebPage` schema broke this rule on all 18 symptom, guide and city pages (`author` → `#kim`); fixed in `lib/schema.ts`. The date lives in `SITE.contentReviewedOn` — **only move it when she has actually re-read.**

---

## Scope of practice — narrowed 2026-08-12

Kim removed three things she does not currently offer:

| Removed | Her reason |
|---|---|
| Adrenal assessment | "I need to learn more about adrenal health" |
| Mold and Lyme testing | "I don't do that yet" |
| Broad screening for underlying conditions | Removed from the prescription answer |

**This reached much further than the two places she named.** The phrase "hormones, thyroid, and adrenal function, plus screening for underlying conditions" had been propagated into ~15 pages when the content engine was built — 37 occurrences of "adrenal", 16 of "underlying conditions". Fixing only the Services card and one FAQ would have left the site contradicting itself, with 50+ stale claims about a licensed provider's scope.

**41 replacements across 18 files.** Everything now reads *"comprehensive testing across hormones and thyroid function."* The service id changed `thyroid-adrenal` → `thyroid`, which also required updating the quiz's `serviceWeights` keys — miss those and quiz results silently stop resolving.

`npm run verify` now fails on any `adrenal`, `underlying conditions`, `mold` or `Lyme` claim in page copy. The `adrenal` entry in `lib/analytics.ts` is exempt — that is the health-vocabulary tripwire, not a claim.

---

## Unknowns

Blocking items live in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md). Most of this list closed on 2026-08-12.

**Answered:**
- ✅ Utah licence number and NPI — published, see above
- ✅ Credentials are complete — Kim confirmed all four, no additions
- ✅ Legal business entity — NAET with Kim LLC, deliberately unpublished
- ✅ Business hours — Mon–Fri 9am–5pm, reachability only
- ✅ Insurance — cash pay only
- ✅ Article review — done, 16 pages carry her name

**Answered 2026-08-16:**
- ✅ **Google Business Profile ownership — resolved.** The profile already existed, is verified, and Kim controls it. This had been the largest remaining blocker for weeks and turned out to be already solved. State as found, and the four fields still needing correction, are in [08-LOCAL-GBP.md](08-LOCAL-GBP.md#state-as-found-2026-08-16)
- ✅ **Social profiles** — Facebook `profile.php?id=61592043292697` and Instagram `hormonereplacementwithkim`, both confirmed via the GBP admin view. In `sameAs` on both entities since 2026-08-21

**Still open:**
- Years in practice — never asked; low value, and absence costs nothing
- Testimonial provenance — the four quotes stay unmarked as `Review` schema regardless
- Menopause Society (MSCP/NCMP) certification — surfaced unprompted by ChatGPT in the AI baseline as the credential it steers people toward. Kim does not hold one. Not a gap to paper over, but a real, achievable credential worth raising with her

Until answered, each is simply absent from the site. Absence is correct; approximation is not.
