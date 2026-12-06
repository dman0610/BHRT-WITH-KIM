import Link from "next/link";
import CtaLink from "@/components/ui/CtaLink";
import HeroMeadow from "@/components/sections/HeroMeadow";
import HeroSkyClock from "@/components/sections/HeroSkyClock";
import { CTA_LABELS } from "@/lib/constants";
import { OFFERINGS, SITE, usd } from "@/lib/site";

/**
 * Homepage hero, rebuilt 2026-12-06 around the meadow (HeroMeadow.tsx).
 *
 * Kim's headshot left the hero: it was a crop of the same photo Meet Kim
 * shows, so the page opened and later repeated the same face. Her photo now
 * appears once, in Meet Kim, which sits directly under the trust strip.
 *
 * Also removed as repeats of what sits directly below:
 *   - the four-item proof row — the trust strip under the hero carries the
 *     same checkable facts (FNP-C, licensed statewide, WorldLink, pricing)
 *   - the five symptom chips — "Recognize any of these?" lists the symptoms
 * That takes the hero from 12 tap targets to 3: book, quiz, package.
 *
 * Four type styles, no more: the tracked-caps kicker, the Cormorant display
 * line, the 20px subhead, and one 18px semibold label style.
 *
 * The H1 holds both the kicker and the display line, so the treatment and the
 * geography — the terms the page ranks for — stay in the heading. The space
 * between the spans keeps the text content from running the two together.
 *
 * Text never animates and never sits on the artwork: the copy has the sky to
 * itself, and .hero-copy reserves room above the meadow (globals.css).
 *
 * The sky follows the real time of day over Lehi (hero-sky-script.ts): six
 * fixed looks, each contrast-checked. In the dark ones (dawn, dusk, night)
 * the text classes below (hero-head, hero-body, …) switch to cream. Without
 * JavaScript it is the day look with the usual forest/ink text.
 */

/** A few stars for the dark looks, right of the copy (desktop only). */
const STARS = [
  [62, 14, 1.6], [71, 8, 1.2], [79, 19, 1.8], [88, 10, 1.3], [94, 24, 1.5],
  [67, 30, 1.1], [84, 33, 1.4], [91, 41, 1.1], [58, 22, 1.2], [75, 44, 1.3],
] as const;

export default function HomeHero() {
  return (
    <section className="hero-meadow relative isolate overflow-hidden">
      <svg aria-hidden="true" className="hero-stars pointer-events-none absolute inset-0 hidden size-full md:block">
        {STARS.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={`${x}%`} cy={`${y}%`} r={r * 1.4} fill="#f5f2ed" />
        ))}
      </svg>
      <HeroSkyClock />
      <div className="hero-copy relative z-10 mx-auto max-w-7xl px-4 pt-22 pb-8 sm:px-6 lg:px-8 lg:pt-28">
        <div className="max-w-xl lg:max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-sm font-semibold text-forest shadow-sm">
            <span aria-hidden="true" className="size-2 rounded-full bg-forest" />
            Now accepting new patients
          </p>

          <h1 className="mt-5">
            <span className="hero-kicker eyebrow block font-sans">
              Bioidentical Hormone Therapy in Utah
            </span>{" "}
            <span className="hero-head mt-3 block text-[2.5rem] leading-[1.08] font-semibold sm:text-5xl lg:text-6xl">
              Your body isn&apos;t broken. It&apos;s asking for support.
            </span>
          </h1>

          <p className="hero-body mt-5 max-w-xl text-lg leading-relaxed">
            Hot flashes, 3 a.m. wake-ups, brain fog. {SITE.provider.fullName},
            helps women in perimenopause and menopause find out what&apos;s
            actually going on, by virtual visit from anywhere in{" "}
            {SITE.contact.state}.
          </p>

          {/* The sticky mobile bar appears once these scroll out of view. */}
          <div data-sticky-cta-start className="mt-7 flex flex-col gap-3 sm:flex-row">
            <CtaLink href={SITE.booking.path}>{CTA_LABELS.primary}</CtaLink>
            <CtaLink href="/quiz" variant="secondary" className="hero-2nd">
              {CTA_LABELS.quiz}
            </CtaLink>
          </div>
          {/*
            The straight-to-booking door (2026-11-28): someone who has already
            decided should not have to go through the free call to find it.
            "for your first two visits" (Dallin, 2026-12-06), so $400 reads as
            the package, not the price of one visit — same wording as the
            booking chooser's "your first two visits".
          */}
          <p className="mt-3">
            <Link
              href={`/book/${OFFERINGS.newPatient.slug}`}
              className="hero-link inline-flex min-h-12 items-center text-base font-semibold underline underline-offset-4"
            >
              Already decided? Book the {OFFERINGS.newPatient.label}:{" "}
              {usd(OFFERINGS.newPatient.price ?? 0)}
              {" for your first two visits "}&rarr;
            </Link>
          </p>
          {/*
            Google rating slot. Add only once the number is real and current,
            read from the Google Business Profile, and never as Review or
            AggregateRating schema (verify fails on it).
          */}
        </div>
      </div>

      <HeroMeadow />
    </section>
  );
}
