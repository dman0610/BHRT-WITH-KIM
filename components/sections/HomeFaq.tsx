import Link from "next/link";
import { ChevronDown } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import { SERVICE_AREA_PAGES, areaSlug } from "@/lib/content";
import { COSTS, OFFERINGS, SITE, usd } from "@/lib/site";

/**
 * "How does virtual hormone care with Kim work?" — the homepage's factual Q&A,
 * as native <details> (2026-11-11). Was a three-card grid.
 *
 * <details> keeps every answer in the server-rendered HTML whether open or
 * not, so nothing is hidden from a crawler; the first item starts open. Same
 * markup as /faq.
 *
 * The FAQPage schema is built from the SAME strings the page renders, so it
 * cannot drift from the visible text. Each answer is 40–80 words and
 * self-contained, which `npm run verify` asserts.
 */
export default function HomeFaq() {
  const { provider, contact, process } = SITE;
  const { freeConsult, newPatient, followUp } = OFFERINGS;
  const [msn] = provider.education;
  const [cdces] = provider.certifications;

  const items: Array<{ question: string; paragraphs: string[]; extra?: React.ReactNode }> = [
    {
      question: "Who provides the care?",
      paragraphs: [
        `${provider.fullName}, a board-certified family nurse practitioner with a Master of Science in Nursing from ${msn.institution} (${msn.year}). She is a ${cdces.name}, has completed all three parts of WorldLink Medical's Optimal Medicine Training in BHRT, and is listed in WorldLink Medical's practitioner directory. Her ${provider.licenseState} license (#${provider.licenseNumber}) and NPI (${provider.npi}) are public records anyone can check.`,
      ],
      extra: (
        <Link href="/about#verify" className="inline-flex min-h-12 items-center font-semibold text-forest underline underline-offset-4 hover:text-forest-deep">
          Kim&apos;s credentials and how to verify them
        </Link>
      ),
    },
    {
      question: "What does it cost?",
      paragraphs: [
        `The first step is a free phone consultation of about ${freeConsult.durationMinutes} minutes. The ${newPatient.label} is ${usd(newPatient.price ?? 0)} and covers a lab order and two visits of about ${newPatient.durationMinutes} minutes, ${newPatient.secondVisitAfter} apart. Ongoing follow-ups are ${usd(followUp.price ?? 0)} each.`,
        `${contact.insurance} Medications and lab fees are not included; lab work is billed separately by the lab and typically costs ${usd(COSTS.labs.low)} to ${usd(COSTS.labs.high)}, depending on the lab and the tests ordered.`,
      ],
      extra: (
        <Link href="/bhrt-cost-utah" className="inline-flex min-h-12 items-center font-semibold text-forest underline underline-offset-4 hover:text-forest-deep">
          What BHRT costs in Utah, in full
        </Link>
      ),
    },
    {
      question: "Does Kim see patients in my area?",
      paragraphs: [
        `Yes, anywhere in ${contact.state}. Kim is licensed statewide and every visit is virtual, so a patient in Ogden, Provo, St. George or Logan follows exactly the same process as one in ${contact.city}. The only in-person step is a blood draw at a ${process.labProvider} location the patient chooses.`,
      ],
      extra: (
        <ul className="flex flex-wrap gap-2">
          {SERVICE_AREA_PAGES.map((area) => (
            <li key={area.slug}>
              <Link
                href={`/service-areas/${areaSlug(area)}`}
                className="inline-flex min-h-12 items-center rounded-full border border-forest/25 bg-cream px-4 text-base font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                BHRT in {area.city}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/service-areas"
              className="inline-flex min-h-12 items-center rounded-full border border-forest/25 bg-cream px-4 text-base font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              All of Utah
            </Link>
          </li>
        </ul>
      ),
    },
  ];

  // Mint since 2026-12-06: it follows the cream ServicePreview on the homepage.
  return (
    <section className="bg-mint py-16 md:py-24">
      <JsonLd
        schema={faqSchema(items.map((i) => ({ question: i.question, answer: i.paragraphs.join(" ") })))}
      />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-semibold text-forest sm:text-4xl">
            How does virtual hormone care with Kim work?
          </h2>
          <p className="mt-4 text-ink">
            Kim is based in {contact.city} and sees patients anywhere in {contact.state} by
            virtual visit. There is no office to drive to.
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => (
            <details
              key={item.question}
              open={i === 0}
              className="group rounded-2xl bg-white shadow-sm"
            >
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-6 py-4 marker:content-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-2xl font-semibold text-forest">{item.question}</h3>
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-forest transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="space-y-3 px-6 pb-6">
                {item.paragraphs.map((p) => (
                  <p key={p} className="text-ink">
                    {p}
                  </p>
                ))}
                {item.extra && <div className="pt-1">{item.extra}</div>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
