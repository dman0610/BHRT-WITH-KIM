import Link from "next/link";
import { FEATURED_SERVICES } from "@/lib/constants";
import Icon from "@/components/ui/Icon";
import CtaLink from "@/components/ui/CtaLink";

export default function ServicePreview() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-forest sm:text-4xl md:text-5xl">
            A whole-body approach to feeling whole
          </h2>
          {/*
            Moved here from the hero on 2026-11-11, unchanged. It replaced
            "BHRT can help … so you can feel like yourself again" in September:
            it says what BHRT is and where it sits — one option, only after
            testing — which is both compliant and the more quotable sentence.
          */}
          <p className="mt-4 text-lg text-ink">
            Bioidentical hormones are molecularly identical to the hormones
            the body makes. For women in perimenopause and menopause, hormone
            therapy is one option for symptoms like hot flashes, night sweats
            and disrupted sleep — considered alongside sleep, nutrition and
            stress, and only after testing.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_SERVICES.map((service) => (
            <li key={service.id}>
              <Link
                href={`/services#${service.id}`}
                className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:p-7"
              >
                <span className="mb-5 flex size-12 items-center justify-center rounded-xl bg-mint">
                  <Icon name={service.icon} aria-hidden="true" className="size-6 text-forest" />
                </span>
                <h3 className="mb-2 text-2xl font-semibold text-forest">{service.shortTitle}</h3>
                <p className="flex-1 text-ink">{service.description}</p>
                <span className="mt-4 text-base font-semibold text-forest underline-offset-4 group-hover:underline">
                  Learn more &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <CtaLink href="/services" variant="secondary">
            See services and pricing
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
