import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/kavyrraData';
import { MediaVisual } from '../components/MediaVisual';
import { usePageMeta } from '../utils/seo';

interface JournalDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function JournalDetailPage({ slug, onNavigate }: JournalDetailPageProps) {
  const article =
    JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? JOURNAL_ARTICLES[0];
  const moreArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug);

  usePageMeta({
    title: `${article.title} — KAVYRRA Journal`,
    description: article.excerpt,
    path: `/journal/${article.slug}`,
    image: article.image,
  });

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      <article className="py-14 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <button
            type="button"
            onClick={() => onNavigate('/journal')}
            className="mb-8 inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#F4F2F8]/20 px-3.5 py-2 text-xs font-medium text-[#D6C8FF] transition-colors hover:border-[#D6C8FF] hover:text-[#F4F2F8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Journal</span>
          </button>

          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D6C8FF]/80">
            {article.category} <span aria-hidden="true">·</span> {article.readTime} <span aria-hidden="true">·</span> {article.editionNote}
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#D6C8FF]/85">
            {article.excerpt}
          </p>

          <div className="mt-10 overflow-hidden rounded-sm border border-[#F4F2F8]/12">
            <MediaVisual
              src={article.image}
              alt={article.title}
              title={article.title}
              variant={article.visualPattern}
              className="aspect-[16/9] w-full"
            />
          </div>

          <div className="mt-12 space-y-6 text-base leading-[1.8] text-[#F4F2F8]/85 sm:text-lg">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      <section className="border-t border-[#F4F2F8]/10 bg-[#22212D]/20 py-16">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <h2 className="font-display text-2xl font-bold text-[#F4F2F8]">
            Continue Reading
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {moreArticles.map((other) => (
              <article
                key={other.slug}
                onClick={() => onNavigate(`/journal/${other.slug}`)}
                className="group cursor-pointer rounded-sm border border-[#F4F2F8]/10 bg-[#09090D] p-6 transition-colors hover:border-[#D6C8FF]/40"
              >
                <p className="text-xs text-[#D6C8FF]/75">
                  {other.category} <span aria-hidden="true">·</span> {other.readTime}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#F4F2F8] group-hover:text-[#D6C8FF]">
                  {other.title}
                </h3>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6C8FF]">
                  <span>Read Essay</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
