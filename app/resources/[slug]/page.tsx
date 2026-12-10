import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, ExternalLink } from "lucide-react";
import { ARTICLES } from "@/lib/articles";
import { BLOG_POSTS } from "@/lib/constants";
import { SITE } from "@/lib/site";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import ScrollAnimator from "@/components/layout/ScrollAnimator";
import CTASection from "@/components/sections/CTASection";
import AuthorByline from "@/components/sections/AuthorByline";

const CATEGORY_COLORS: Record<string, string> = {
  Hormones: "bg-mint text-forest",
  Nutrition: "bg-mint text-forest",
  Lifestyle: "bg-mint text-ink",
  Detox: "bg-mint text-forest",
};

type Props = {
  params: Promise<{ slug: string }>;
};


export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) return {};
  return pageMetadata({
    // The short form — full headlines run to 70 chars, which produced an
    // 86-char title tag that Google truncated mid-phrase. The full headline
    // still renders as the page h1.
    title: article.titleSegment,
    description: article.metaDescription,
    path: `/resources/${slug}`,
    type: "article",
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = ARTICLES[slug];

  if (!article) notFound();

  const formattedDate = new Date(article.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const badgeColor = CATEGORY_COLORS[article.category] ?? "bg-mint text-forest";

  return (
    <>
      {/*
        `author` resolves to the practice, not to Kim — see articleSchema() in
        lib/schema.ts. These pieces are AI-drafted and unreviewed by her, and
        the schema has to agree with the disclosure at the foot of this page.
      */}
      <JsonLd
        schema={[
          articleSchema({
            slug,
            headline: article.title,
            description: article.intro,
            datePublished: article.date,
            image: article.image,
            citations: article.sources.map((s) => ({
              title: s.title,
              url: s.url,
            })),
          }),
          breadcrumbSchema([
            { name: "Resources", path: "/resources" },
            { name: article.title, path: `/resources/${slug}` },
          ]),
        ]}
      />

      <ScrollAnimator />

      {/* Hero */}
      <section className="surface-dark bg-forest pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/resources"
            className="flex w-fit min-h-12 items-center gap-2 text-cream/90 hover:text-cream text-sm font-semibold transition-colors mb-4"
          >
            <ArrowLeft className="size-4" />
            Back to Resources
          </Link>

          <span
            className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${badgeColor} mb-4`}
          >
            {article.category}
          </span>

          <h1 className="font-heading text-3xl font-semibold text-cream sm:text-4xl md:text-5xl leading-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-lg text-cream/90 leading-relaxed">
            {article.intro}
          </p>

          <div className="mt-6 flex items-center gap-5 text-sm text-cream/90">
            <span className="flex items-center gap-1.5">
              <Calendar className="size-4" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" />
              {article.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div
            className="
              text-ink leading-relaxed
              [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-forest [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:first:mt-0
              [&_p]:mb-5 [&_p]:text-base [&_p]:text-ink
              [&_ul]:mb-5 [&_ul]:pl-6 [&_ul]:space-y-2
              [&_li]:text-ink/90 [&_li]:list-disc
              [&_strong]:text-ink [&_strong]:font-semibold
              [&_em]:italic
              [&_blockquote]:border-l-4 [&_blockquote]:border-forest/30 [&_blockquote]:pl-5 [&_blockquote]:py-1 [&_blockquote]:my-7 [&_blockquote]:italic [&_blockquote]:text-ink [&_blockquote]:text-lg
            "
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Sources */}
          <div className="mt-14 pt-8 border-t border-cream-300">
            <h2 className="font-heading text-xl font-semibold text-forest mb-5">
              Sources &amp; Further Reading
            </h2>
            <ol className="space-y-3">
              {article.sources.map((source, i) => (
                <li key={i} className="flex gap-3 text-sm text-ink">
                  <span className="font-semibold text-forest shrink-0">
                    {i + 1}.
                  </span>
                  <span>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-forest hover:text-forest-deep underline underline-offset-2 inline-flex min-h-11 items-center gap-1"
                    >
                      {source.title}
                      <ExternalLink className="size-3 shrink-0" />
                    </a>
                    <span className="block text-ink mt-0.5">
                      {source.journal}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/*
            Kim read these articles on 2026-08-12 and 2026-08-15 and sent
            corrections, several of which removed or rewrote whole passages.
            The byline now carries her review date.

            The AI-drafting disclosure stays and is now MORE accurate, not less:
            it names who reviewed the content and when. Dropping it because a
            clinician has reviewed would misrepresent how the drafts were
            produced. Both facts are true and both are stated.
          */}
          <div className="mt-10 border-t border-cream-300 pt-8">
            <AuthorByline reviewedOn={SITE.contentReviewedOn} />
          </div>

          {/* Disclaimer */}
          <p className="mt-6 text-sm text-ink leading-relaxed">
            This article is for informational purposes only and does not
            constitute medical advice. Always consult a qualified healthcare
            provider before making changes to your health regimen. Researched
            and drafted with AI assistance, then reviewed and approved by{" "}
            {SITE.provider.fullName}.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
