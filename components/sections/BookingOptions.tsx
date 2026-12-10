import { Check } from "lucide-react";
import CtaLink from "@/components/ui/CtaLink";
import { CTA_LABELS } from "@/lib/constants";
import { OFFERINGS, SITE, usd, type OfferingKey } from "@/lib/site";

/**
 * "Choose where to start" — every bookable thing on the site, side by side.
 *
 * Added 2026-11-28. Until then every prominent button led to the free call,
 * and the New Patient Package and follow-up visits were reachable only from
 * /services and the bottom of /book. A visitor who had already decided had no
 * obvious way to book what she wanted.
 *
 * Three doors, sorted by where the visitor is:
 *   new and unsure        → free 15-minute call (booking button)
 *   new and ready         → New Patient Package (booking button, the emphasised card)
 *   already a patient     → follow-up visit (outline, it serves fewer people)
 *
 * Every figure and bullet reads from OFFERINGS in lib/site.ts.
 */
type Door = {
  key: OfferingKey;
  eyebrow: string;
  title: string;
  price: string;
  priceNote: string;
  href: string;
  cta: string;
  featured?: boolean;
  variant: "primary" | "secondary";
};

export default function BookingOptions({
  heading = "Choose where to start",
  intro = "Three ways to book, depending on where you are. Every price is listed here, before you book.",
  exclude,
  headingLevel = "h2",
  className = "bg-cream",
  id = "book-options",
}: {
  heading?: string;
  intro?: string;
  /** Leave out the option the current page already books. */
  exclude?: OfferingKey;
  headingLevel?: "h2" | "h3";
  className?: string;
  id?: string;
}) {
  const { freeConsult, newPatient, followUp } = OFFERINGS;
  const doors: Door[] = [
    {
      key: "freeConsult",
      eyebrow: "New here",
      title: `Free ${freeConsult.durationMinutes}-minute call`,
      price: "Free",
      priceNote: `By phone, about ${freeConsult.durationMinutes} minutes`,
      href: SITE.booking.path,
      cta: CTA_LABELS.primary,
      variant: "primary",
    },
    {
      key: "newPatient",
      eyebrow: "Ready to start care",
      title: newPatient.label,
      price: usd(newPatient.price ?? 0),
      priceNote: `Your first two visits, then ${usd(followUp.price ?? 0)} per visit`,
      href: `/book/${newPatient.slug}`,
      cta: `Book the ${newPatient.label}`,
      featured: true,
      variant: "primary",
    },
    {
      key: "followUp",
      eyebrow: "Returning patients",
      title: "Follow-up visit",
      price: usd(followUp.price ?? 0),
      priceNote: "Per visit, once care has started",
      href: `/book/${followUp.slug}`,
      cta: "Book a follow-up visit",
      variant: "secondary",
    },
  ];
  const shown = doors.filter((d) => d.key !== exclude);
  const highlights = { freeConsult: freeConsult.highlights, newPatient: newPatient.highlights, followUp: followUp.highlights };
  const Heading = headingLevel;
  const CardHeading = headingLevel === "h2" ? "h3" : "h4";

  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow text-forest">Book</p>
          <Heading className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">{heading}</Heading>
          <p className="mt-4 text-ink">{intro}</p>
        </div>

        <ul className={`grid gap-5 ${shown.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 md:max-w-4xl md:mx-auto"}`}>
          {shown.map((d) => (
            <li
              key={d.key}
              className={`flex flex-col rounded-3xl p-7 shadow-sm ${
                d.featured
                  ? "surface-dark bg-forest text-cream shadow-lg md:-my-3 md:py-10"
                  : "border border-forest/15 bg-white text-ink"
              }`}
            >
              <p className={`eyebrow ${d.featured ? "text-cream" : "text-forest"}`}>{d.eyebrow}</p>
              <CardHeading
                className={`mt-2 text-2xl font-semibold ${d.featured ? "text-cream" : "text-forest"}`}
              >
                {d.title}
              </CardHeading>
              <p className={`mt-3 font-heading text-5xl font-semibold ${d.featured ? "text-cream" : "text-forest"}`}>
                {d.price}
              </p>
              <p className={`mt-1 text-base ${d.featured ? "text-cream/90" : "text-ink"}`}>{d.priceNote}</p>
              <ul className={`mt-5 flex-1 space-y-2.5 border-t pt-5 ${d.featured ? "border-cream/25" : "border-forest/10"}`}>
                {highlights[d.key].map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <Check
                      aria-hidden="true"
                      className={`mt-1 size-5 shrink-0 ${d.featured ? "text-cream" : "text-forest"}`}
                    />
                    <span className={d.featured ? "text-cream/90" : "text-ink"}>{h}</span>
                  </li>
                ))}
              </ul>
              <CtaLink href={d.href} variant={d.variant} className="mt-7 w-full">
                {d.cta}
              </CtaLink>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-3xl text-center text-base text-ink">
          {SITE.labDisclosure} Medications, if prescribed, are paid for at the
          pharmacy you choose. {SITE.contact.insurance}
        </p>
      </div>
    </section>
  );
}
