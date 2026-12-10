import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import HeroSkyClock from "@/components/sections/HeroSkyClock";
import { CTA_LABELS } from "@/lib/constants";
import { OFFERINGS, SITE, usd } from "@/lib/site";
import restPhoto from "@/public/hero/hero-rest.jpg";

/**
 * Homepage hero, rebuilt 2026-12-10 from Kim's mock ("Feel like yourself
 * again." beside a photo of a woman resting), simplified to one message and
 * one action.
 *
 * WHAT IT SAYS. The H1 keeps the kicker, so the treatment and the geography
 * (the terms the page ranks for, 02-KEYWORD-MAP) stay in the heading, then
 * Kim's line. Her mock's subhead ("Hormones can help you sleep better, have
 * more energy…") is an efficacy promise the content standards rule out, so
 * the subhead states facts instead: who the care is for, who provides it,
 * how. The headline is aspirational, like the quiz's "You Deserve to Feel Like
 * Yourself Again" (05-CONTENT-STANDARDS keeps that one deliberately).
 *
 * TWO ACTIONS. The free call (the front door), and the package link for
 * someone who has already decided (Dallin, 2026-12-06: "for your first two
 * visits"). The quiz button left: the CTA band at the foot of the page has it.
 *
 * THE PHOTO is decorative (empty alt). It is the only image above the fold,
 * so it loads first (fetchPriority). On phones it sits above the copy; from
 * 1024px it fills the right of the hero and fades into the background, which
 * is why the fade is a mask, not an overlay: it fades into whatever colour
 * the time of day has made the background.
 *
 * TIME OF DAY. hero-sky-script.ts picks one of six looks from where the sun
 * is over Lehi. Here it is the light in the room: warm cream by day, peach at
 * sunrise and sunset, blue-grey at dawn and dusk, moonlit navy at night. The
 * photo is tinted to match (.hero-photo-tint, a multiply layer) and the text
 * turns cream in the dark looks. Without JavaScript it is the day look.
 */

/* Kim's mock sets the subhead in an italic serif. One weight, homepage only:
   declared here so it is preloaded on "/" and nowhere else. */
const serifItalic = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "600",
  style: "italic",
  display: "swap",
});

export default function HomeHero() {
  return (
    <section className="hero-room relative isolate overflow-hidden">
      <HeroSkyClock />

      <div className="hero-photo" aria-hidden="true">
        <Image
          src={restPhoto}
          alt=""
          fetchPriority="high"
          loading="eager"
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="hero-photo-img"
        />
        <div className="hero-photo-tint" />
      </div>

      <div className="hero-copy relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h1>
            <span className="hero-kicker eyebrow block font-sans">
              Bioidentical Hormone Therapy in Utah
            </span>{" "}
            <span className="hero-head mt-4 block text-[3rem] leading-[1.02] font-semibold tracking-[-0.01em] sm:text-[4rem] lg:text-[5rem] xl:text-[6rem]">
              <span className="block">Feel like</span>{" "}
              <span className="block">yourself again.</span>
            </span>
          </h1>

          <p className={`hero-body mt-6 max-w-md text-[1.375rem] leading-snug sm:text-2xl lg:text-[1.75rem] xl:max-w-lg xl:text-[1.875rem] ${serifItalic.className}`}>
            Hormone care for women in perimenopause and menopause, with{" "}
            {SITE.provider.fullName}. Virtual visits from anywhere in{" "}
            {SITE.contact.state}.
          </p>

          {/* The sticky mobile bar appears once these scroll out of view. */}
          <div data-sticky-cta-start className="mt-8 flex flex-col items-start gap-3">
            <Link href={SITE.booking.path} className="hero-btn">
              {CTA_LABELS.primary}
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href={`/book/${OFFERINGS.newPatient.slug}`}
              className="hero-link inline-flex min-h-12 max-w-[24rem] items-center py-1 text-[1rem] leading-snug font-semibold underline underline-offset-4 xl:max-w-none"
            >
              {/* One text run, so it wraps as a sentence. Kept to 24rem below
                  1280px: wider, it runs onto the photo (measured 1.5:1). */}
              <span>
                {`Already decided? Book the ${OFFERINGS.newPatient.label}: ${usd(OFFERINGS.newPatient.price ?? 0)} for your first two visits`}{" "}
                &rarr;
              </span>
            </Link>
          </div>
          {/*
            Google rating slot. Add only once the number is real and current,
            read from the Google Business Profile, and never as Review or
            AggregateRating schema (verify fails on it).
          */}
        </div>
      </div>
    </section>
  );
}
