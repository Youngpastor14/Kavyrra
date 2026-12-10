import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  ARTISTS,
  BRAND,
  EVENTS,
  JOURNAL_ARTICLES,
  PARTNERSHIP_TIERS,
  PRIVATE_PAVILION_IMAGE,
} from '../data/kavyrraData';
import { HeroSection } from '../components/HeroSection';
import { SpatialExplorer } from '../components/SpatialExplorer';
import { MediaVisual } from '../components/MediaVisual';
import { usePageMeta } from '../utils/seo';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  usePageMeta({
    title: 'KAVYRRA — Beyond the Ordinary. Into the Extraordinary.',
    description:
      'KAVYRRA (kuh-VEER-ah) produces immersive music festivals, exclusive nightlife, private salons, and cultural experiences across Nigeria and international destinations.',
    path: '/',
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.gsap-settle');
      blocks.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18 },
          {
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToExplorer = () => {
    const target = document.getElementById('spatial-explorer');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/experiences');
    }
  };

  const featuredDemoEvents = EVENTS.filter((e) => e.isFlagshipDemo).slice(0, 3);
  const featuredArtists = ARTISTS.slice(0, 4);
  const previewArticles = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <div ref={containerRef} className="bg-[#09090D] text-[#F4F2F8]">
      {/* 1. Full-Screen 3D Hero */}
      <HeroSection
        onExploreExperiences={scrollToExplorer}
        onDiscoverBrand={() => onNavigate('/about')}
      />

      {/* 2. Brand Introduction — Editorial Split */}
      <section className="border-t border-[#F4F2F8]/10 bg-[#09090D] py-16 md:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
          <div className="lg:col-span-5 gsap-settle">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
              Identity
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-4xl lg:text-[2.75rem]">
              {BRAND.name}{' '}
              <span className="block sm:inline font-normal text-xl sm:text-2xl text-[#D6C8FF]/80">
                ({BRAND.pronunciation})
              </span>
            </h2>
            <p className="mt-4 text-sm font-medium tracking-wide text-[#FF593D]">
              {BRAND.tagline}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-7 gsap-settle">
            <p className="text-lg leading-relaxed text-[#F4F2F8]/92 sm:text-xl lg:text-2xl lg:leading-[1.45]">
              KAVYRRA is an experiential entertainment house designing live music festivals, architectural nightlife sanctuaries, and curated cultural worlds across Nigeria and international cities.
            </p>
            <p className="text-sm leading-relaxed text-[#F4F2F8]/75 sm:text-base max-w-2xl">
              We treat sound, sculptural lighting, physical space, and hospitality as a single choreographed discipline—turning every gathering from Lagos to Accra and Dubai into a distinct sensory territory.
            </p>

            <div className="grid gap-6 border-t border-[#F4F2F8]/12 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-display text-base font-semibold text-[#F4F2F8]">
                  Culture
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#F4F2F8]/72">
                  Rooted in contemporary West African creative leadership with global architectural dialogue.
                </p>
              </div>
              <div>
                <p className="font-display text-base font-semibold text-[#F4F2F8]">
                  Music
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#F4F2F8]/72">
                  Custom acoustic arrays, live modular synthesis, and uninterrupted selector narratives.
                </p>
              </div>
              <div>
                <p className="font-display text-base font-semibold text-[#F4F2F8]">
                  Experiences
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#F4F2F8]/72">
                  Monumental public festivals alongside discreet, commissioned private salons.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Spatial Experience Explorer (Signature Feature) */}
      <SpatialExplorer
        events={EVENTS}
        onSelectEvent={(slug) => onNavigate(`/events/${slug}`)}
        onViewAll={() => onNavigate('/experiences')}
      />

      {/* 4. Flagship Worlds — Asymmetric Editorial Showcase (No Boxed Card Clones) */}
      <section className="border-t border-[#F4F2F8]/10 bg-[#09090D] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between gsap-settle">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                Portfolio Concepts
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-4xl lg:text-[2.75rem]">
                Flagship Worlds
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/experiences')}
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-sm border border-[#F4F2F8]/18 px-4 py-2 text-xs font-semibold text-[#D6C8FF] whitespace-nowrap transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#F4F2F8]"
            >
              <span>All Experiences</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Lead Showcase */}
            {featuredDemoEvents[0] && (
              <div className="lg:col-span-7 gsap-settle">
                <button
                  type="button"
                  onClick={() => onNavigate(`/events/${featuredDemoEvents[0].slug}`)}
                  className="group block w-full text-left focus-visible:outline-none"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm">
                    <MediaVisual
                      src={featuredDemoEvents[0].image}
                      alt={`${featuredDemoEvents[0].title} — ${featuredDemoEvents[0].location}`}
                      title={featuredDemoEvents[0].title}
                      variant={featuredDemoEvents[0].visualTheme}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#09090D]/80 via-transparent to-transparent"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#F4F2F8]/12 pb-6">
                    <div>
                      <p className="text-xs font-medium text-[#D6C8FF]/85">
                        {featuredDemoEvents[0].location} <span aria-hidden="true">·</span> {featuredDemoEvents[0].category}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F2F8] sm:text-3xl group-hover:text-[#D6C8FF] transition-colors duration-150">
                        {featuredDemoEvents[0].title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#F4F2F8]/78">
                        {featuredDemoEvents[0].concept}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-2 h-5 w-5 shrink-0 text-[#D6C8FF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              </div>
            )}

            {/* Secondary Stacked Pair */}
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-10">
              {featuredDemoEvents.slice(1).map((event) => (
                <button
                  key={event.slug}
                  type="button"
                  onClick={() => onNavigate(`/events/${event.slug}`)}
                  className="group block w-full text-left focus-visible:outline-none gsap-settle"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm">
                    <MediaVisual
                      src={event.image}
                      alt={`${event.title} — ${event.location}`}
                      title={event.title}
                      variant={event.visualTheme}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#09090D]/75 via-transparent to-transparent"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4 border-b border-[#F4F2F8]/12 pb-5">
                    <div>
                      <p className="text-xs font-medium text-[#D6C8FF]/85">
                        {event.location} <span aria-hidden="true">·</span> {event.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F4F2F8] group-hover:text-[#D6C8FF] transition-colors duration-150">
                        {event.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#F4F2F8]/75">
                        {event.concept}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-2 h-4 w-4 shrink-0 text-[#D6C8FF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Artist Showcase — Borderless Editorial Strip */}
      <section className="border-t border-[#F4F2F8]/10 bg-[#09090D] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between gsap-settle">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                Sonic & Visual Roster
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-4xl lg:text-[2.75rem]">
                Artists Shaping the Room
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/artists')}
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-sm border border-[#F4F2F8]/18 px-4 py-2 text-xs font-semibold text-[#D6C8FF] whitespace-nowrap transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#F4F2F8]"
            >
              <span>Full Artist Roster</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredArtists.map((artist) => (
              <button
                key={artist.slug}
                type="button"
                onClick={() => onNavigate(`/artists/${artist.slug}`)}
                className="group block w-full text-left focus-visible:outline-none gsap-settle"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-sm">
                  <MediaVisual
                    src={artist.image}
                    alt={`${artist.name} — ${artist.discipline}`}
                    title={artist.name}
                    subtitle={artist.origin}
                    variant={artist.visualSignature}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 border-b border-[#F4F2F8]/10 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#D6C8FF]/85">{artist.origin}</p>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D6C8FF]/70 group-hover:text-[#F4F2F8]" />
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#F4F2F8] group-hover:text-[#D6C8FF] transition-colors duration-150">
                    {artist.name}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#F4F2F8]/72">
                    {artist.discipline}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. KAVYRRA Brand World — Open Hairline Architectural Matrix */}
      <section className="border-t border-[#F4F2F8]/10 bg-[#22212D]/20 py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 gsap-settle">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                The Brand World
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-4xl lg:text-[2.75rem]">
                Four Pillars of Every Production
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F4F2F8]/78 sm:text-base max-w-md">
                Each edition is engineered from the ground up around space, acoustics, light choreography, and cultural resonance.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#7228F5] px-5 py-2.5 text-xs font-semibold text-[#F4F2F8] transition-colors duration-150 hover:bg-[#8442f7]"
              >
                <span>Our Philosophy & Story</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7 border-t border-[#F4F2F8]/12 pt-8 lg:border-t-0 lg:pt-0 gsap-settle">
              {[
                {
                  num: '01.',
                  title: 'Spatial Architecture',
                  desc: 'Custom rigging, monolithic staging, and guest sightline engineering tailored to waterfronts, brutalist courtyards, and urban atriums.',
                },
                {
                  num: '02.',
                  title: 'Acoustic Precision',
                  desc: 'Directional sound arrays and psychoacoustic room calibration delivering visceral sub-bass warmth with crystal vocal clarity.',
                },
                {
                  num: '03.',
                  title: 'Sculptural Light',
                  desc: 'Suspended kinetic installations, refractive prisms, and restrained violet-and-amber atmospheres rather than visual clutter.',
                },
                {
                  num: '04.',
                  title: 'Curated Lineups',
                  desc: 'Cross-continental programming pairing West African pioneers with international electronic innovators and live ensembles.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.num}
                  className="border-t border-[#F4F2F8]/12 pt-5"
                >
                  <span className="font-display text-xs font-semibold tabular-nums text-[#FF593D]">
                    {pillar.num}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F4F2F8]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F2F8]/75">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Private Experiences — Full-Bleed Architectural Split */}
      <section className="border-t border-[#F4F2F8]/10 bg-[#09090D] py-16 md:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 md:px-8 lg:grid-cols-12 lg:items-stretch lg:px-12">
          <div className="overflow-hidden rounded-sm lg:col-span-7 gsap-settle">
            <MediaVisual
              src={PRIVATE_PAVILION_IMAGE}
              alt="KAVYRRA private architectural dinner salon beneath a suspended geometric light canopy"
              title="SOLSTICE Private Pavilion"
              variant="horizon-lattice"
              className="aspect-[16/10] w-full lg:h-full lg:aspect-auto"
              imgClassName="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between border-t border-[#F4F2F8]/12 pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:py-4 lg:col-span-5 gsap-settle">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                Private Commissions
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-4xl">
                Private Events & Corporate Salons
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F4F2F8]/78 sm:text-base">
                Beyond our public calendar, KAVYRRA designs invitation-only dinners, architectural brand unveilings, and bespoke celebrations across Lagos, Dubai, Accra, and London.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-[#F4F2F8]/12 pt-6 text-sm text-[#D6C8FF]/90">
                <li>— Custom spatial lighting & scenic architecture</li>
                <li>— Private artist booking & bespoke chamber scoring</li>
                <li>— Concierge hospitality & discreet guest transit</li>
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('/private-events')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#7228F5] px-6 py-3 text-sm font-semibold text-[#F4F2F8] transition-colors duration-150 hover:bg-[#8442f7]"
              >
                <span>Commission a Private Event</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Partnerships Section — Hairline Divided Editorial Columns */}
      <section className="border-t border-[#F4F2F8]/10 bg-[#09090D] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between gsap-settle">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                Cultural Collaboration
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-4xl lg:text-[2.75rem]">
                Partnerships Built Inside the Architecture
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/partnerships')}
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-sm border border-[#F4F2F8]/18 px-4 py-2 text-xs font-semibold text-[#D6C8FF] whitespace-nowrap transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#F4F2F8]"
            >
              <span>Partnership Dossier</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid gap-8 border-t border-[#F4F2F8]/12 pt-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-[#F4F2F8]/12">
            {PARTNERSHIP_TIERS.map((tier, idx) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between lg:px-8 first:lg:pl-0 last:lg:pr-0 gsap-settle"
              >
                <div>
                  <p className="font-display text-xs font-semibold tabular-nums text-[#FF593D]">
                    0{idx + 1}. {tier.focus}
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl font-bold text-[#F4F2F8]">
                    {tier.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F2F8]/76">
                    {tier.description}
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-[#F4F2F8]/10 pt-4 text-[13px] text-[#D6C8FF]/85">
                  {tier.deliverables.slice(0, 3).map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Journal Preview */}
      <section className="border-t border-[#F4F2F8]/10 bg-[#09090D] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between gsap-settle">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                KAVYRRA Journal
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-4xl lg:text-[2.75rem]">
                Notes on Sound, Space & Culture
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-sm border border-[#F4F2F8]/18 px-4 py-2 text-xs font-semibold text-[#D6C8FF] whitespace-nowrap transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#F4F2F8]"
            >
              <span>Read Journal</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {previewArticles.map((article) => (
              <button
                key={article.slug}
                type="button"
                onClick={() => onNavigate(`/journal/${article.slug}`)}
                className="group block w-full text-left focus-visible:outline-none gsap-settle"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm">
                  <MediaVisual
                    src={article.image}
                    alt={article.title}
                    title={article.title}
                    variant={article.visualPattern}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-4 border-b border-[#F4F2F8]/10 pb-5">
                  <p className="text-xs text-[#D6C8FF]/80">
                    {article.category} <span aria-hidden="true">·</span> {article.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#F4F2F8] group-hover:text-[#D6C8FF] transition-colors duration-150">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F2F8]/72 line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final Conversion CTA */}
      <section className="border-t border-[#F4F2F8]/10 bg-[radial-gradient(ellipse_at_top,rgba(114,40,245,0.2)_0%,rgba(9,9,13,1)_72%)] py-20 md:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 text-center md:px-8 lg:px-12 gsap-settle">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]">
            {BRAND.tagline}
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl">
            Step Inside the Next KAVYRRA Experience
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#F4F2F8]/78 sm:text-base">
            Explore our portfolio concepts, commission a private architectural salon, or connect with our production studio.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/experiences')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#7228F5] px-7 py-3 text-sm font-semibold text-[#F4F2F8] transition-colors duration-150 hover:bg-[#8442f7]"
            >
              <span>Browse Experiences</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-[#F4F2F8]/25 bg-[#09090D]/80 px-7 py-3 text-sm font-semibold text-[#F4F2F8] transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#D6C8FF]"
            >
              <span>Contact Studio</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
