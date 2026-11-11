import CtaLink from "@/components/ui/CtaLink";
import { CTA_LABELS } from "@/lib/constants";
import { SITE } from "@/lib/site";

/**
 * Closing call to action, shared by the homepage, /services, /testimonials
 * and every article. Forest band: gold booking button, cream-outline quiz
 * button. `surface-dark` switches the focus ring to cream; the sticky mobile
 * bar hides while this section is on screen.
 */
export default function CTASection() {
  return (
    <section
      data-sticky-cta-stop
      className="surface-dark relative overflow-hidden bg-forest py-16 md:py-24 grain-overlay"
    >
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold text-cream sm:text-4xl md:text-5xl">
          Ready to feel like yourself again?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/90">
          Many women are told that exhaustion, brain fog, and sleepless nights
          are simply part of getting older. A conversation is a good place to
          start finding out what else might be going on.
        </p>
        <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
          <CtaLink href={SITE.booking.path}>{CTA_LABELS.primary}</CtaLink>
          <CtaLink href="/quiz" variant="secondaryOnDark">
            {CTA_LABELS.quiz}
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
