import Link from "next/link";
import CtaLink from "@/components/ui/CtaLink";
import HeroMeadow from "@/components/sections/HeroMeadow";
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
 * Text never animates and never sits on the artwork: the copy has the cream
 * sky to itself, and .hero-copy reserves room above the meadow (globals.css).
 */
export default function HomeHero() {
  return (
    <section className="hero-meadow relative isolate overflow-hidden bg-cream">
      <div className="hero-copy relative z-10 mx-auto max-w-7xl px-4 pt-22 pb-8 sm:px-6 lg:px-8 lg:pt-28">
        <div className="max-w-xl lg:max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-sm font-semibold text-forest shadow-sm">
            <span aria-hidden="true" className="size-2 rounded-full bg-forest" />
            Now accepting new patients
          </p>

          <h1 className="mt-5">
            <span className="eyebrow block font-sans text-forest">
              Bioidentical Hormone Therapy in Utah
            </span>{" "}
            <span className="mt-3 block text-[2.5rem] leading-[1.08] font-semibold text-forest sm:text-5xl lg:text-6xl">
              Your body isn&apos;t broken. It&apos;s asking for support.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink">
            Hot flashes, 3 a.m. wake-ups, brain fog. {SITE.provider.fullName},
            helps women in perimenopause and menopause find out what&apos;s
            actually going on, by virtual visit from anywhere in{" "}
            {SITE.contact.state}.
          </p>

          {/* The sticky mobile bar appears once these scroll out of view. */}
          <div data-sticky-cta-start className="mt-7 flex flex-col gap-3 sm:flex-row">
            <CtaLink href={SITE.booking.path}>{CTA_LABELS.primary}</CtaLink>
            <CtaLink href="/quiz" variant="secondary">
              {CTA_LABELS.quiz}
            </CtaLink>
          </div>
          {/*
            The straight-to-booking door (2026-11-28): someone who has already
            decided should not have to go through the free call to find it.
          */}
          <p className="mt-3">
            <Link
              href={`/book/${OFFERINGS.newPatient.slug}`}
              className="inline-flex min-h-12 items-center text-base font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
            >
              Already decided? Book the {OFFERINGS.newPatient.label},{" "}
              {usd(OFFERINGS.newPatient.price ?? 0)} &rarr;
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
