import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/kavyrraData';
import { JournalArticle } from '../types/kavyrra';
import { MediaVisual } from '../components/MediaVisual';
import { usePageMeta } from '../utils/seo';

interface JournalPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: ('All' | JournalArticle['category'])[] = [
  'All',
  'Architecture',
  'Sound Culture',
  'Nightlife Design',
  'Global Scenes',
];

export function JournalPage({ onNavigate }: JournalPageProps) {
  const [activeCat, setActiveCat] = useState<'All' | JournalArticle['category']>('All');

  usePageMeta({
    title: 'Journal — KAVYRRA Editorial',
    description:
      'Editorial dispatches on stage architecture, West African electronic culture, optical nightlife design, and psychoacoustics.',
    path: '/journal',
  });

  const articles = useMemo(() => {
    if (activeCat === 'All') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((a) => a.category === activeCat);
  }, [activeCat]);

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      <section className="border-b border-[#F4F2F8]/10 py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
            KAVYRRA Journal
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl lg:text-6xl">
            Dispatches on Music, Space & Nightlife Culture
          </h1>

          <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#7228F5] text-[#F4F2F8]'
                      : 'border border-[#F4F2F8]/14 text-[#D6C8FF]/80 hover:border-[#D6C8FF]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-2">
            {articles.map((article) => (
              <button
                key={article.slug}
                type="button"
                onClick={() => onNavigate(`/journal/${article.slug}`)}
                className="group block w-full text-left border-b border-[#F4F2F8]/12 pb-8 focus-visible:outline-none"
              >
                <div className="aspect-[16/9] w-full overflow-hidden rounded-sm">
                  <MediaVisual
                    src={article.image}
                    alt={article.title}
                    title={article.title}
                    variant={article.visualPattern}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#D6C8FF]/85">
                      {article.category} <span aria-hidden="true">·</span> {article.readTime} <span aria-hidden="true">·</span> {article.editionNote}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F2F8] group-hover:text-[#D6C8FF] transition-colors duration-150">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F4F2F8]/75">
                      {article.excerpt}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-2 h-5 w-5 shrink-0 text-[#D6C8FF]" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
