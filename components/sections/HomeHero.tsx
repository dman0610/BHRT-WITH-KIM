import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck, Phone, Video } from "lucide-react";
import Icon from "@/components/ui/Icon";
import CtaLink from "@/components/ui/CtaLink";
import { CTA_LABELS } from "@/lib/constants";
import { OFFERINGS, SITE, usd } from "@/lib/site";

/*
  What women come to Kim about — a description of scope, not a list of results.

  This read "BHRT May Help With: … Metabolism & Weight Management" until
  2026-09-22. The site's own weight page says hormone therapy is not a
  weight-loss treatment, so the homepage was contradicting it.

  Each links to the quiz (2026-11-11). The quiz has no preselect parameter, so
  these go to plain /quiz; the accessible name says where the link goes.
*/
const CARE_AREAS = [
  { label: "Hot Flashes & Night Sweats", icon: "sun" },
  { label: "Sleep & Energy", icon: "moon" },
  { label: "Mood & Focus", icon: "brain" },
  { label: "Midlife Weight Changes", icon: "scale" },
  { label: "Cycle Changes", icon: "flower" },
] as const;

/*
  Four checkable facts, each traceable to lib/site.ts. "Pricing posted" gave
  way to WorldLink on 2026-11-28 (the trust strip below says "Transparent
  pricing"). "No office visits":
  every appointment is virtual; the one in-person step is a LabCorp draw,
  which the How-it-works section states.
*/
const PROOF = [
  { label: "Board-certified FNP-C", icon: BadgeCheck },
  { label: `Free ${OFFERINGS.freeConsult.durationMinutes}-minute call`, icon: Phone },
  // Kim completed all three parts of WorldLink Medical's training, Nov 2026.
  // "Trained", never "certified" — see SITE.provider.worldLink.
  { label: "WorldLink Medical trained", icon: Award },
  { label: "No office visits", icon: Video },
] as const;

/**
 * Homepage hero, rebuilt 2026-11-11 for conversion.
 *
 * Measured on the old hero at 375×812: photo first (~400px), H1 at ~590px,
 * first booking button at ~1,770px. Now the headline, subhead and primary
 * button come first, and both buttons sit above the fold at 1280×800.
 *
 * Four type styles, no more: the tracked-caps kicker, the Cormorant display
 * line, the 20px subhead, and one 18px semibold label style shared by the
 * buttons, proof row, symptom links and photo badge.
 *
 * The H1 holds both the kicker and the display line, so the treatment and the
 * geography — the terms the page ranks for — stay in the heading. The space
 * between the spans keeps the text content from running the two together.
 */
export default function HomeHero() {
  return (
    <section className="relative bg-cream">
      <div className="mx-auto max-w-7xl px-4 pt-22 pb-12 sm:px-6 lg:px-8 lg:pt-32 lg:pb-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          <div>
            <h1>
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
            <p className="mt-4">
              <Link
                href={`/book/${OFFERINGS.newPatient.slug}`}
                className="inline-flex min-h-12 items-center text-base font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
              >
                Already decided? Book the {OFFERINGS.newPatient.label},{" "}
                {usd(OFFERINGS.newPatient.price ?? 0)} &rarr;
              </Link>
            </p>

            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-6">
              {PROOF.map(({ label, icon: ProofIcon }) => (
                <li key={label} className="flex items-center gap-2 text-base font-semibold text-ink">
                  <ProofIcon aria-hidden="true" className="size-5 shrink-0 text-forest" />
                  {label}
                </li>
              ))}
              {/*
                Google rating slot. Add only once the number is real and current,
                read from the Google Business Profile, and never as Review or
                AggregateRating schema (verify fails on it):
                <li className="flex items-center gap-2 text-base font-semibold text-ink">
                  <Star aria-hidden="true" className="size-5 shrink-0 text-forest" />
                  [rating] on Google
                </li>
              */}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative h-80 overflow-hidden rounded-3xl shadow-lg sm:h-96 lg:aspect-[4/5] lg:h-auto">
              <Image
                src="/kim-headshot.jpg"
                // Her full professional name — doubles as an entity signal.
                alt={SITE.provider.fullName}
                width={636}
                height={844}
                className="h-full w-full object-cover object-[50%_25%]"
                /*
                  Rendered ~384px wide below lg and ~480px in the lg column.
                  `priority` is deprecated in Next 16; these two are the
                  replacement (node_modules/next/dist/docs, image.md).
                */
                sizes="(min-width: 1024px) 440px, 384px"
                fetchPriority="high"
                loading="eager"
              />
            </div>
            <p className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-base font-semibold text-cream shadow-lg">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-mint" />
              Now accepting new patients
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-forest">Care for women experiencing:</p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {CARE_AREAS.map(({ label, icon }) => (
                <li key={label}>
                  <Link
                    href="/quiz"
                    aria-label={`${label}: take the symptom quiz`}
                    className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-forest/20 bg-white px-4 text-base font-semibold text-ink shadow-sm transition-colors hover:border-forest hover:text-forest"
                  >
                    <Icon name={icon} aria-hidden="true" className="size-5 text-forest" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
