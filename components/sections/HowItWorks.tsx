import Link from "next/link";
import CtaLink from "@/components/ui/CtaLink";
import { CTA_LABELS } from "@/lib/constants";
import { OFFERINGS, SITE, usd } from "@/lib/site";

/**
 * "How it works" — three steps, every fact from lib/site.ts.
 *
 * Replaces the homepage's HowCareWorks block and the price paragraph that sat
 * in the facts grid. Package shape per Kim, 2026-11-11: a lab order, a
 * 60-minute visit to review labs and agree a plan, and a second 60-minute
 * visit about 2½ months later with refills; ongoing visits after that.
 *
 * Wording rules held here (docs/00-BUSINESS-FACTS.md): the free call is never
 * described as where a treatment plan is made; LabCorp, not Kim, draws blood;
 * the lab range always carries "depending on the lab and the tests ordered";
 * the follow-up cadence keeps "or sooner if needed"; a prescription is
 * described as filled IF it is part of the plan, never as a given.
 */
export default function HowItWorks() {
  const { freeConsult, newPatient, followUp } = OFFERINGS;
  const { process } = SITE;

  const steps = [
    {
      title: `Free ${freeConsult.durationMinutes}-minute call`,
      price: usd(freeConsult.price ?? 0),
      body: [
        "Talk through your symptoms, ask questions, and see whether working together is a fit. The call is by phone and carries no obligation.",
      ],
    },
    {
      title: "Labs near you",
      price: "Billed by the lab",
      body: [
        `Kim provides the lab order at no extra charge. It arrives by email, you book with ${process.labProvider}, and the draw happens at the patient service center you choose. It is the only in-person step.`,
        SITE.labDisclosure,
      ],
    },
    {
      title: "Your plan",
      price: usd(newPatient.price ?? 0),
      body: [
        `The ${newPatient.label} covers two visits of about ${newPatient.durationMinutes} minutes. The first reviews your labs and sets a plan together. The second, ${newPatient.secondVisitAfter} later, reviews repeat labs and the plan. Portal messaging is included in between.`,
        `Ongoing visits are ${usd(followUp.price ?? 0)}, typically ${process.followUpCadence}. If a prescription is part of the plan, it can be filled at ${process.pharmacy}.`,
      ],
    },
  ];

  return (
    <section id="how-it-works" className="bg-mint py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow text-forest">How it works</p>
          <h2 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">
            How does getting started work?
          </h2>
          <p className="mt-4 text-ink">
            Three steps, all by virtual visit except one blood draw, with the
            prices stated up front.
          </p>
        </div>

        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm md:p-7">
              <div className="flex items-center justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center rounded-full bg-forest font-heading text-xl font-semibold text-cream"
                >
                  {i + 1}
                </span>
                <span className="rounded-full bg-mint px-3 py-1 text-sm font-semibold text-forest">
                  {step.price}
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-forest">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              {step.body.map((p) => (
                <p key={p} className="mt-3 text-ink">
                  {p}
                </p>
              ))}
            </li>
          ))}
        </ol>

        <p className="mt-6 text-center text-base font-semibold text-ink">
          {SITE.contact.insurance} No membership or program fees.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          <CtaLink href={SITE.booking.path}>{CTA_LABELS.primary}</CtaLink>
          <p className="flex flex-col items-center gap-1 text-center sm:flex-row sm:gap-5">
            <Link
              href="/bhrt-cost-utah"
              className="inline-flex min-h-12 items-center font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
            >
              See full pricing
            </Link>
            <Link
              href={`/book/${newPatient.slug}`}
              className="inline-flex min-h-12 items-center font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
            >
              Ready to start? Book the {newPatient.label}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
