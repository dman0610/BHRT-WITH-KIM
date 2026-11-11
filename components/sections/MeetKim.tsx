import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * "Meet Kim" — who provides the care, in checkable facts.
 *
 * Carries the canonical entity statement verbatim. It opened the hero until
 * 2026-11-11; the hero now leads with the hook, and `npm run verify` still
 * requires the sentence somewhere in the homepage's visible text, because it
 * must match /llms.txt, the MedicalBusiness schema and the GBP description.
 */
export default function MeetKim() {
  const { provider, contact } = SITE;
  const [msn] = provider.education;
  const [cdces] = provider.certifications;

  const facts = [
    "Board-certified family nurse practitioner (FNP-C)",
    `Master of Science in Nursing, ${msn.institution} (${msn.year})`,
    cdces.name,
    "BHRT training through WorldLink Medical",
    `Based in ${contact.city}; sees patients statewide by virtual visit`,
  ];

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl shadow-lg md:max-w-none">
          <Image
            src="/kim-hero.jpg"
            alt={provider.fullName}
            width={857}
            height={1342}
            sizes="(min-width: 768px) 420px, 384px"
            className="aspect-[4/5] h-auto w-full object-cover object-top"
          />
        </div>

        <div>
          <p className="eyebrow text-forest">Your provider</p>
          <h2 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">Meet Kim</h2>
          <p className="mt-4 text-ink">{SITE.entityStatement}</p>

          <ul className="mt-6 space-y-3">
            {facts.map((f) => (
              <li key={f} className="flex items-start gap-3 text-ink">
                <BadgeCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-forest" />
                {f}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-ink">
            Utah license <span className="whitespace-nowrap">#{provider.licenseNumber}</span>{" "}
            and NPI {provider.npi} are public records anyone can check.
          </p>

          <p className="mt-4 flex flex-col gap-1 sm:flex-row sm:gap-6">
            <Link
              href="/about#verify"
              className="inline-flex min-h-12 items-center font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
            >
              Kim&apos;s credentials and how to verify them
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
            >
              Read Kim&apos;s story
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
