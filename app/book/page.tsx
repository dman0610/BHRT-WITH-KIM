import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { SITE, OFFERINGS, usd } from "@/lib/site";
import BookingEmbed from "@/components/sections/BookingEmbed";
import BookingOptions from "@/components/sections/BookingOptions";
import HowCareWorks from "@/components/sections/HowCareWorks";
import ScrollAnimator from "@/components/layout/ScrollAnimator";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Book a Free 15-Minute Consultation",
  // Sourced from lib/site.ts so the booking pages can't drift apart.
  description: OFFERINGS.freeConsult.metaDescription,
  path: "/book",
});

export default function BookPage() {
  return (
    <>
      {/*
        The free consultation priced at 0 — an explicit zero is a stronger,
        more quotable signal than omitting the price, and it is the practice's
        primary CTA. /services carried Offer markup while the actual booking
        pages carried none.
      */}
      <JsonLd
        schema={[
          serviceSchema({
            name: OFFERINGS.freeConsult.label,
            description: OFFERINGS.freeConsult.blurb,
            price: 0,
            path: "/book",
          }),
          breadcrumbSchema([{ name: "Book a Consultation", path: "/book" }]),
        ]}
      />
      <ScrollAnimator />

      {/* Hero */}
      <section className="surface-dark bg-forest pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-semibold text-cream sm:text-5xl md:text-6xl">
            Book a Free 15-Minute Consultation
          </h1>
          {/*
            The 15 minutes is stated in the H1 and again below. Unqualified,
            "free consultation" reads as a full visit — and someone arriving
            expecting an hour has a bad first experience before paying anything.
            See docs/00-BUSINESS-FACTS.md.
          */}
          <p className="mt-6 text-lg text-cream/90 max-w-2xl mx-auto leading-relaxed">
            A short phone call with Kim Yadon, FNP-C, at no cost and with no obligation.
            Virtual visits throughout Utah.
          </p>
          {/*
            Not everyone arriving here wants the free call. Until 2026-11-28
            the paid options sat at the very bottom of this page.
          */}
          <p className="mt-6 flex flex-col items-center gap-1 text-base sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
            <a href="#booking" className="inline-flex min-h-12 items-center font-semibold text-cream underline underline-offset-4">
              Choose a time for the free call
            </a>
            <Link href={`/book/${OFFERINGS.newPatient.slug}`} className="inline-flex min-h-12 items-center font-semibold text-cream underline underline-offset-4">
              Ready to start? {OFFERINGS.newPatient.label}, {usd(OFFERINGS.newPatient.price ?? 0)}
            </Link>
            <Link href={`/book/${OFFERINGS.followUp.slug}`} className="inline-flex min-h-12 items-center font-semibold text-cream underline underline-offset-4">
              Returning patient? Book a follow-up
            </Link>
          </p>
        </div>
      </section>

      {/* What the free call covers */}
      <section className="bg-cream py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="animate-on-scroll rounded-3xl bg-white p-6 md:p-10 shadow-sm">
            <h2 className="font-heading text-2xl font-semibold text-forest mb-2">
              What the free call covers
            </h2>
            <p className="text-base text-ink mb-5">
              About {OFFERINGS.freeConsult.durationMinutes} minutes.
            </p>
            <ul className="space-y-3 text-ink leading-relaxed">
              <li className="flex gap-3">
                <span className="text-forest font-bold shrink-0">✓</span>
                A chance to ask questions about bioidentical hormone therapy and
                how Kim works
              </li>
              <li className="flex gap-3">
                <span className="text-forest font-bold shrink-0">✓</span>
                A quick look at what you&apos;ve been experiencing, to see
                whether working together is a fit
              </li>
              <li className="flex gap-3">
                <span className="text-forest font-bold shrink-0">✓</span>
                A lab order at no charge, if testing makes sense as a next step
              </li>
            </ul>

            {/*
              Sets the expectation honestly. The free call is a short intro, not
              a condensed version of the paid visit.
            */}
            <p className="mt-6 rounded-xl bg-mint px-4 py-3 text-base text-ink leading-relaxed">
              <span className="font-medium text-ink">Good to know:</span> this
              is a short introductory call, not a full appointment. The full
              evaluation of history, symptoms and a care plan happens in the{" "}
              {OFFERINGS.newPatient.durationMinutes}-minute first visit of the{" "}
              <Link
                href={`/book/${OFFERINGS.newPatient.slug}`}
                className="text-forest underline underline-offset-4 hover:text-forest transition-colors font-medium"
              >
                {OFFERINGS.newPatient.label}
              </Link>{" "}
              ({usd(OFFERINGS.newPatient.price ?? 0)}). The call and the lab
              order are free. {SITE.labDisclosure}
            </p>
          </div>
        </div>
      </section>

      {/* How care works */}
      <section className="bg-cream pb-12 md:pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="animate-on-scroll">
            <HowCareWorks heading="If you decide to move forward" />
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="booking" className="bg-mint py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <BookingEmbed
            offering="freeConsult"
            title="Choose a Time"
            description="Select a time that works for you. Booking is secure and online."
          />
        </div>
      </section>

      <BookingOptions
        exclude="freeConsult"
        heading="Already know what you need?"
        intro="Book the New Patient Package directly, or a follow-up visit if you are already a patient."
      />
    </>
  );
}
