import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SYMPTOMS } from "@/lib/constants";
import { SYMPTOM_PAGES } from "@/lib/content";
import Icon from "@/components/ui/Icon";

/**
 * "Recognize any of these?" — moved up to third on the homepage (2026-11-11);
 * it started more than halfway down the page before.
 *
 * Each card goes to the page that answers it (see SYMPTOMS in lib/constants.ts
 * — they all pointed at /services once). Cards are full tap targets, 72px+
 * tall, in a 2-column grid on a phone.
 */
export default function SymptomBar() {
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-semibold text-forest sm:text-4xl">
            Recognize any of these?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink">
            These symptoms aren&apos;t &ldquo;just your age&rdquo; — they&apos;re
            your body asking for support.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
          {SYMPTOMS.map((symptom) => (
            <li key={symptom.label}>
              <Link
                href={symptom.href}
                className="group flex h-full min-h-18 items-center gap-3 rounded-2xl border border-forest/15 bg-white px-4 py-4 text-ink shadow-sm transition-colors hover:border-forest md:px-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint">
                  <Icon name={symptom.icon} aria-hidden="true" className="size-5 text-forest" />
                </span>
                <span className="text-base leading-snug font-semibold group-hover:text-forest">
                  {symptom.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center">
          <Link
            href="/symptoms"
            className="inline-flex min-h-12 items-center gap-2 font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
          >
            See all {SYMPTOM_PAGES.length} symptom topics
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </p>
      </div>
    </section>
  );
}
