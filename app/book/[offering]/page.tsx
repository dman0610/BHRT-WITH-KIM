import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalendarCheck,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  MessageCircle,
  RefreshCw,
  Video,
  type LucideIcon,
} from "lucide-react";
import { SITE, OFFERINGS, PAID_OFFERINGS, COSTS, usd, type OfferingKey } from "@/lib/site";
import BookingEmbed from "@/components/sections/BookingEmbed";
import BookingOptions from "@/components/sections/BookingOptions";
import HowCareWorks from "@/components/sections/HowCareWorks";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import CtaLink from "@/components/ui/CtaLink";
import { CTA_LABELS } from "@/lib/constants";

type Props = { params: Promise<{ offering: string }> };

/** Resolve a URL slug back to its offering key. Free consult lives at /book. */
function resolveOffering(slug: string): OfferingKey | null {
  const entry = (Object.keys(OFFERINGS) as OfferingKey[]).find(
    (key) => OFFERINGS[key].slug === slug && OFFERINGS[key].slug !== ""
  );
  return entry ?? null;
}

export function generateStaticParams() {
  return PAID_OFFERINGS.map((offering) => ({ offering: offering.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = resolveOffering((await params).offering);
  if (!key) return {};

  const { label, metaDescription, slug } = OFFERINGS[key];
  return pageMetadata({
    title: `Book ${label}`,
    description: metaDescription,
    path: `/book/${slug}`,
  });
}

/**
 * The two paid booking pages, redesigned 2026-11-28 as pages that sell the
 * thing they book: price and a "book now" button in the hero, then what is
 * included, what it costs end to end, the Healthie calendar, and the questions
 * people ask right before paying.
 *
 *   /book/new-patient-package — starting care. A timeline of the four things
 *     the package includes, and three package-specific FAQs.
 *   /book/follow-up — for current patients. What to have ready before booking,
 *     from Kim's patient-partnership notes (2026-11-11).
 *
 * Every figure reads from lib/site.ts; every claim traces to
 * docs/00-BUSINESS-FACTS.md.
 */
export default async function BookOfferingPage({ params }: Props) {
  const key = resolveOffering((await params).offering);
  if (!key) notFound();

  return key === "newPatient" ? <PackagePage /> : <FollowUpPage />;
}

function Schema({ k }: { k: OfferingKey }) {
  const { label, blurb, price, slug } = OFFERINGS[k];
  return (
    <JsonLd
      schema={[
        serviceSchema({
          name: label,
          description: blurb,
          ...(price !== null && { price }),
          path: `/book/${slug}`,
        }),
        breadcrumbSchema([
          { name: "Book a Consultation", path: "/book" },
          { name: label, path: `/book/${slug}` },
        ]),
      ]}
    />
  );
}

function Hero({
  eyebrow,
  title,
  price,
  priceNote,
  summary,
  bookLabel,
  secondary,
  footnote,
}: {
  eyebrow: string;
  title: string;
  price: string;
  priceNote: string;
  summary: string;
  bookLabel: string;
  secondary: { href: string; label: string };
  footnote: string;
}) {
  return (
    <section className="surface-dark bg-forest pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="eyebrow text-cream">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold text-cream sm:text-5xl md:text-6xl">{title}</h1>
        <p className="mt-6 font-heading text-6xl font-semibold text-cream">
          {price}
          <span className="ml-2 align-middle font-sans text-lg font-semibold text-cream/90">{priceNote}</span>
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-cream/90">{summary}</p>
        <div data-sticky-cta-start className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
          <CtaLink href="#booking">{bookLabel}</CtaLink>
          <CtaLink href={secondary.href} variant="secondaryOnDark">
            {secondary.label}
          </CtaLink>
        </div>
        <p className="mt-5 text-base text-cream/90">{footnote}</p>
      </div>
    </section>
  );
}

function Calendar({ k, title, description }: { k: OfferingKey; title: string; description: string }) {
  return (
    <section id="booking" className="scroll-mt-20 bg-mint py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <BookingEmbed offering={k} title={title} description={description} />
      </div>
    </section>
  );
}

function PackagePage() {
  const pkg = OFFERINGS.newPatient;
  const fu = OFFERINGS.followUp;
  const pkgPrice = usd(pkg.price ?? 0);
  const fuPrice = usd(fu.price ?? 0);
  const labs = `${usd(COSTS.labs.low)} to ${usd(COSTS.labs.high)}`;

  // The four things the package includes, in the order they happen.
  const steps: Array<{ icon: LucideIcon; when: string; text: string }> = [
    { icon: FlaskConical, when: "First", text: pkg.includes[0] },
    { icon: Video, when: "Visit 1", text: pkg.includes[1] },
    { icon: MessageCircle, when: "In between", text: pkg.includes[3] },
    { icon: CalendarCheck, when: `Visit 2, ${pkg.secondVisitAfter} later`, text: pkg.includes[2] },
  ];

  const faqs = [
    {
      question: "Is the free call required before the New Patient Package?",
      answer: `No. The free ${OFFERINGS.freeConsult.durationMinutes}-minute phone call is optional and is there for anyone who wants to ask questions before committing. Anyone ready to start care can book the ${pkg.label} directly. The package includes the lab order, so testing can be done before the first ${pkg.durationMinutes}-minute visit with ${SITE.provider.fullName}.`,
    },
    {
      question: "What happens after the New Patient Package ends?",
      answer: `Care continues with follow-up visits at ${fuPrice} each, typically ${SITE.process.followUpCadence}. Patients book about two weeks before a medication refill is due, which leaves time to complete labs and review them first. Messaging through the Healthie patient portal stays available for questions between visits.`,
    },
    {
      question: "Does the New Patient Package price include labs or medications?",
      answer: `No. The ${pkgPrice} covers the lab order, two virtual visits of about ${pkg.durationMinutes} minutes and portal messaging. Lab work is billed separately by the lab and typically costs ${labs}, depending on the lab and the tests ordered. Medications, if a prescription is part of the plan, are paid for at the pharmacy the patient chooses.`,
    },
  ];

  return (
    <>
      <Schema k="newPatient" />
      <JsonLd schema={faqSchema(faqs)} />

      <Hero
        eyebrow={`Start care with ${SITE.provider.fullName}`}
        title={pkg.label}
        price={pkgPrice}
        priceNote="for your first two visits"
        summary={`A lab order and two virtual visits of about ${pkg.durationMinutes} minutes, ${pkg.secondVisitAfter} apart, with portal messaging in between. After that, visits are ${fuPrice} each.`}
        bookLabel={`Book the ${pkg.label}`}
        secondary={{ href: SITE.booking.path, label: `Talk first: free ${OFFERINGS.freeConsult.durationMinutes}-minute call` }}
        footnote={`${SITE.contact.insurance} No membership or program fees.`}
      />

      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-forest sm:text-4xl">What does the package include?</h2>
          <p className="mt-4 text-lg text-ink">
            Four things, in the order they happen. Every visit is by phone or
            video; the only in-person step is a blood draw at a{" "}
            {SITE.process.labProvider} location you choose.
          </p>
          <ol className="relative mt-10 ml-5 space-y-6 border-l-2 border-forest/20 pl-8">
            {steps.map(({ icon: StepIcon, when, text }) => (
              <li key={when} className="relative">
                <span className="absolute -left-[3.15rem] flex size-10 items-center justify-center rounded-full bg-forest text-cream">
                  <StepIcon aria-hidden="true" className="size-5" />
                </span>
                <p className="eyebrow text-forest">{when}</p>
                <p className="mt-1 text-lg text-ink">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-forest sm:text-4xl">What does it cost, start to finish?</h2>
          <p className="mt-4 text-lg text-ink">
            The package is the only up-front fee. Labs and medications are billed
            by the lab and the pharmacy, never by the practice.
          </p>
          <table className="mt-8 w-full text-left text-ink">
            <thead>
              <tr className="border-b-2 border-forest/20 text-base">
                <th scope="col" className="py-3 pr-4 font-semibold">What</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Cost</th>
                <th scope="col" className="hidden py-3 font-semibold sm:table-cell">Billed by</th>
              </tr>
            </thead>
            <tbody>
              {[
                [pkg.label, pkgPrice, "BHRT with Kim"],
                ["Follow-up visits after the package", `${fuPrice} each`, "BHRT with Kim"],
                ["Lab work", `Typically ${labs}`, SITE.process.labProvider],
                ["Medications, if prescribed", "Varies", "Your pharmacy"],
              ].map(([what, cost, by]) => (
                <tr key={what} className="border-b border-forest/10">
                  <td className="py-3.5 pr-4 font-semibold">{what}</td>
                  <td className="py-3.5 pr-4">{cost}</td>
                  <td className="hidden py-3.5 sm:table-cell">{by}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 text-base text-ink">
            {SITE.contact.insurance}{" "}
            <Link href="/services#costs" className="font-semibold text-forest underline underline-offset-4 hover:text-forest-deep">
              Estimated medication costs
            </Link>{" "}
            ·{" "}
            <Link href="/bhrt-cost-utah" className="font-semibold text-forest underline underline-offset-4 hover:text-forest-deep">
              What a typical first year costs
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-cream pb-16 md:pb-20 pt-2">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <HowCareWorks heading="How do labs, prescriptions and follow-ups work?" />
        </div>
      </section>

      <Calendar
        k="newPatient"
        title="Choose a time for your first visit"
        description="Secure online booking through Healthie. Your lab order follows, so results are ready for the visit."
      />

      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-forest sm:text-4xl">Questions before booking</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => (
              <details key={f.question} open={i === 0} className="group rounded-2xl bg-white shadow-sm">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-6 py-4 marker:content-none [&::-webkit-details-marker]:hidden">
                  <h3 className="text-xl font-semibold text-forest">{f.question}</h3>
                  <span aria-hidden="true" className="text-2xl text-forest transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-6 pb-6 text-ink">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section data-sticky-cta-stop className="bg-mint py-14 md:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-forest sm:text-3xl">Prefer to talk first?</h2>
          <p className="mt-3 text-ink">
            The free {OFFERINGS.freeConsult.durationMinutes}-minute phone call is a
            chance to ask questions before committing to anything.
          </p>
          <CtaLink href={SITE.booking.path} className="mt-6">{CTA_LABELS.primary}</CtaLink>
        </div>
      </section>
    </>
  );
}

function FollowUpPage() {
  const fu = OFFERINGS.followUp;
  const fuPrice = usd(fu.price ?? 0);

  // From Kim's patient-partnership notes, 2026-11-11.
  const checklist: Array<{ icon: LucideIcon; title: string; text: string }> = [
    { icon: RefreshCw, title: "Book ahead of your refill", text: `Schedule ${SITE.process.refillLeadTime}, so there is time for labs and review before anything runs out.` },
    { icon: FlaskConical, title: "Finish ordered labs first", text: `If Kim ordered labs, complete them at ${SITE.process.labProvider} before the visit so the results can be reviewed together.` },
    { icon: HeartPulse, title: "Bring your home numbers", text: "If Kim has asked you to track them, have your recent blood pressure readings and waist and neck measurements ready to share." },
    { icon: ClipboardList, title: "Note your questions", text: "Jot down symptoms, side effects or questions since the last visit. Quick questions can also go through the Healthie patient portal." },
  ];

  return (
    <>
      <Schema k="followUp" />

      <Hero
        eyebrow="For current patients"
        title={fu.label}
        price={fuPrice}
        priceNote="per visit"
        summary={fu.blurb}
        bookLabel="Book your follow-up"
        secondary={{ href: SITE.booking.path, label: `New patient? Free ${OFFERINGS.freeConsult.durationMinutes}-minute call` }}
        footnote={`${SITE.contact.insurance} Labs and medications are billed separately.`}
      />

      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-forest sm:text-4xl">What should I do before booking a follow-up?</h2>
          <p className="mt-4 max-w-3xl text-lg text-ink">
            Four things make a follow-up visit more useful. They come from how
            Kim asks patients to work with her between visits.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {checklist.map(({ icon: ItemIcon, title, text }) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mint">
                  <ItemIcon aria-hidden="true" className="size-5 text-forest" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-forest">{title}</h3>
                  <p className="mt-1 text-ink">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-forest sm:text-4xl">What does a follow-up visit cover?</h2>
          <ul className="mt-6 space-y-3">
            {fu.includes.map((item) => (
              <li key={item} className="flex gap-3 text-lg text-ink">
                <span className="shrink-0 font-bold text-forest">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base text-ink">
            Each visit is {fuPrice}. {SITE.labDisclosure} If a prescription is part
            of the plan, it can be filled at {SITE.process.pharmacy}.
          </p>
        </div>
      </section>

      <Calendar
        k="followUp"
        title="Choose a time"
        description="Secure online booking through Healthie."
      />

      <div data-sticky-cta-stop>
        <BookingOptions
          exclude="followUp"
          heading="Not a patient yet?"
          intro="New patients start with a free call or go straight to the New Patient Package."
        />
      </div>
    </>
  );
}
