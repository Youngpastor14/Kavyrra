import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { EVENTS } from '../data/kavyrraData';
import { EventCategory } from '../types/kavyrra';
import { MediaVisual } from '../components/MediaVisual';
import { usePageMeta } from '../utils/seo';

interface ExperiencesPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: ('All' | EventCategory)[] = [
  'All',
  'Music Festival',
  'Exclusive Nightlife',
  'Cultural Experience',
  'Private Concept',
];

const LOCATIONS = [
  'All Destinations',
  'Lagos, Nigeria',
  'Dubai, UAE',
  'Accra, Ghana',
  'London, UK',
  'Lagos & International',
];

export function ExperiencesPage({ onNavigate }: ExperiencesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All Destinations');
  const [query, setQuery] = useState('');

  usePageMeta({
    title: 'Experiences — KAVYRRA',
    description:
      'Explore KAVYRRA music festivals, architectural nightlife sanctuaries, and cultural experiences across Lagos, Accra, Dubai, and London.',
    path: '/experiences',
  });

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVENTS.filter((event) => {
      const catMatch = selectedCategory === 'All' || event.category === selectedCategory;
      const locMatch =
        selectedLocation === 'All Destinations' || event.location === selectedLocation;
      const textMatch =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.subtitle.toLowerCase().includes(q) ||
        event.location.toLowerCase().includes(q) ||
        event.concept.toLowerCase().includes(q);
      return catMatch && locMatch && textMatch;
    });
  }, [selectedCategory, selectedLocation, query]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedLocation('All Destinations');
    setQuery('');
  };

  const leadEvent = filteredEvents[0];
  const restEvents = filteredEvents.slice(1);

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      {/* Page Header */}
      <section className="border-b border-[#F4F2F8]/10 py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
            Experiences Index
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl lg:text-6xl">
            Curated Gatherings Across Cities & Formats
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F4F2F8]/75 sm:text-base">
            From open-air waterfront festivals in Lagos to subterranean-feeling nocturnal sanctuaries in Dubai and kinetic exhibitions in Accra. Portfolio concepts below feature configurable calendar windows and external ticketing routes.
          </p>

          {/* Hairline Editorial Filter Bar (No SaaS Toolbar Box) */}
          <div className="mt-10 flex flex-col gap-5 border-t border-[#F4F2F8]/12 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
                        ? 'bg-[#7228F5] text-[#F4F2F8]'
                        : 'border border-[#F4F2F8]/14 text-[#D6C8FF]/80 hover:border-[#D6C8FF]/45 hover:text-[#F4F2F8]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label htmlFor="location-filter" className="sr-only">
                Filter by destination
              </label>
              <select
                id="location-filter"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="min-h-[40px] border-b border-[#F4F2F8]/20 bg-[#09090D] px-1 py-2 text-xs font-medium text-[#F4F2F8] focus:border-[#7228F5] focus:outline-none"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} className="bg-[#09090D]">
                    {loc}
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D6C8FF]/65"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by title or city"
                  aria-label="Search experiences"
                  className="w-full min-h-[40px] border-b border-[#F4F2F8]/20 bg-transparent pl-6 pr-2 text-xs text-[#F4F2F8] placeholder:text-[#F4F2F8]/45 focus:border-[#7228F5] focus:outline-none sm:w-52"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Asymmetric Showcase */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="mb-8 flex items-center justify-between text-xs text-[#D6C8FF]/80">
            <p className="tabular-nums">
              {filteredEvents.length} of {EVENTS.length} portfolio concepts
            </p>
            {(selectedCategory !== 'All' ||
              selectedLocation !== 'All Destinations' ||
              query.trim() !== '') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[#FF593D] hover:underline"
              >
                <X className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {!leadEvent ? (
            <div className="border-y border-[#F4F2F8]/12 py-16 text-center">
              <p className="font-display text-xl font-semibold text-[#F4F2F8]">
                No experiences match your selected filters
              </p>
              <p className="mt-2 text-sm text-[#F4F2F8]/70">
                Reset your filters to explore all KAVYRRA demonstration editions and private formats.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-sm bg-[#7228F5] px-5 py-2 text-xs font-semibold text-[#F4F2F8]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-14">
              {/* Lead Full-Span Split */}
              <button
                type="button"
                onClick={() => onNavigate(`/events/${leadEvent.slug}`)}
                className="group grid w-full gap-8 text-left lg:grid-cols-12 lg:items-center focus-visible:outline-none border-b border-[#F4F2F8]/12 pb-12"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm lg:col-span-7">
                  <MediaVisual
                    src={leadEvent.image}
                    alt={`${leadEvent.title} — ${leadEvent.location}`}
                    title={leadEvent.title}
                    subtitle={leadEvent.location}
                    variant={leadEvent.visualTheme}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="space-y-4 lg:col-span-5">
                  <p className="text-xs font-medium text-[#D6C8FF]/85">
                    {leadEvent.location} <span aria-hidden="true">·</span> {leadEvent.category}
                  </p>
                  <h2 className="font-display text-3xl font-bold text-[#F4F2F8] sm:text-4xl group-hover:text-[#D6C8FF] transition-colors duration-150">
                    {leadEvent.title}
                  </h2>
                  <p className="text-sm font-medium text-[#FF593D]">{leadEvent.subtitle}</p>
                  <p className="text-sm leading-relaxed text-[#F4F2F8]/78 sm:text-base">
                    {leadEvent.concept}
                  </p>
                  <div className="pt-3 flex items-center justify-between border-t border-[#F4F2F8]/10 text-xs">
                    <span className="text-[#D6C8FF]/75">{leadEvent.dateWindow}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#F4F2F8] group-hover:text-[#D6C8FF]">
                      Open Experience <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </button>

              {/* Remaining Editorial Grid */}
              {restEvents.length > 0 && (
                <div className="grid gap-10 md:grid-cols-2">
                  {restEvents.map((event) => (
                    <button
                      key={event.slug}
                      type="button"
                      onClick={() => onNavigate(`/events/${event.slug}`)}
                      className="group block w-full text-left border-b border-[#F4F2F8]/12 pb-8 focus-visible:outline-none"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm">
                        <MediaVisual
                          src={event.image}
                          alt={`${event.title} — ${event.location}`}
                          title={event.title}
                          subtitle={event.location}
                          variant={event.visualTheme}
                          className="h-full w-full"
                          imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-[#D6C8FF]/85">
                            {event.location} <span aria-hidden="true">·</span> {event.category}
                          </p>
                          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F4F2F8] group-hover:text-[#D6C8FF] transition-colors duration-150">
                            {event.title}
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-[#F4F2F8]/75">
                            {event.concept}
                          </p>
                          <p className="mt-3 text-xs text-[#D6C8FF]/75">{event.dateWindow}</p>
                        </div>
                        <ArrowUpRight className="mt-2 h-5 w-5 shrink-0 text-[#D6C8FF]" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
