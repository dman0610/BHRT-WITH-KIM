import Link from "next/link";
import { Quote, Star } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/lib/constants";
import { SITE } from "@/lib/site";

/**
 * "What patients say" — Google reviews, quoted.
 *
 * Driven by GOOGLE_REVIEWS so more can be added as they come in. One review
 * renders as a large pull quote; two or more as a grid. See the data's
 * comment for the privacy and incentive rules every entry has to meet.
 *
 * The five stars are visible text describing a real rating, never schema:
 * Review/AggregateRating markup on your own business is a manual-action risk
 * and `npm run verify` fails the build on it.
 */
export default function TestimonialSection() {
  const reviews = GOOGLE_REVIEWS;
  if (reviews.length === 0) return null;
  const single = reviews.length === 1;

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${single ? "max-w-4xl" : "max-w-6xl"}`}>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-semibold text-forest sm:text-4xl">What patients say</h2>
          <p className="mt-3 text-ink">From Kim&apos;s reviews on Google.</p>
        </div>

        <ul className={single ? "" : "grid gap-5 md:grid-cols-2 lg:grid-cols-3"}>
          {reviews.map((r) => (
            <li key={r.name}>
              <figure
                className={`relative flex h-full flex-col rounded-2xl bg-white shadow-sm ${
                  single ? "p-8 md:p-12" : "p-6 md:p-7"
                }`}
              >
                <Quote aria-hidden="true" className="absolute top-5 right-5 size-8 text-forest/15" />
                <p className="flex items-center gap-0.5" aria-label="5-star review on Google">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} aria-hidden="true" className="size-4 fill-forest text-forest" />
                  ))}
                </p>
                <blockquote className="mt-4 flex-1">
                  <p
                    className={`font-heading italic leading-snug text-ink ${
                      single ? "text-2xl md:text-3xl" : "text-xl"
                    }`}
                  >
                    &ldquo;{r.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-5 text-base font-semibold text-ink">
                  {r.name} <span className="font-normal">· Google review</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <p className="mt-8 flex flex-col items-center gap-1 text-center sm:flex-row sm:justify-center sm:gap-6">
          {SITE.contact.googleBusinessProfileUrl && (
            <a
              href={SITE.contact.googleBusinessProfileUrl}
              className="inline-flex min-h-12 items-center font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
            >
              Read every review on Google
            </a>
          )}
          <Link
            href="/testimonials"
            className="inline-flex min-h-12 items-center font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
          >
            More from patients
          </Link>
        </p>
      </div>
    </section>
  );
}
