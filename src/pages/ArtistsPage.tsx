import { ArrowUpRight } from 'lucide-react';
import { ARTISTS, EVENTS } from '../data/kavyrraData';
import { MediaVisual } from '../components/MediaVisual';
import { usePageMeta } from '../utils/seo';

interface ArtistsPageProps {
  onNavigate: (path: string) => void;
}

export function ArtistsPage({ onNavigate }: ArtistsPageProps) {
  usePageMeta({
    title: 'Artists & Performers — KAVYRRA',
    description:
      'Discover the electronic producers, spatial DJs, kinetic light sculptors, and live percussionists featured across KAVYRRA conceptual editions.',
    path: '/artists',
  });

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      <section className="border-b border-[#F4F2F8]/10 py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
            Sonic & Visual Roster
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl lg:text-6xl">
            Performers & Spatial Collaborators
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F4F2F8]/75 sm:text-base">
            Fictional portfolio profiles representing the multidisciplinary sonic architects, selectors, and kinetic light artists shaping KAVYRRA’s experiential formats.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {ARTISTS.map((artist) => {
              const linkedEvents = EVENTS.filter((e) =>
                artist.associatedEventSlugs.includes(e.slug)
              );

              return (
                <button
                  key={artist.slug}
                  type="button"
                  onClick={() => onNavigate(`/artists/${artist.slug}`)}
                  className="group block w-full text-left border-b border-[#F4F2F8]/12 pb-6 focus-visible:outline-none"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-sm">
                    <MediaVisual
                      src={artist.image}
                      alt={`${artist.name} — ${artist.discipline}`}
                      title={artist.name}
                      subtitle={artist.origin}
                      variant={artist.visualSignature}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="mt-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#D6C8FF]/85">
                        {artist.origin}
                      </p>
                      <ArrowUpRight className="h-4 w-4 text-[#D6C8FF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#F4F2F8] group-hover:text-[#D6C8FF] transition-colors duration-150">
                      {artist.name}
                    </h2>
                    <p className="text-xs font-medium text-[#FF593D]">
                      {artist.discipline}
                    </p>
                    <p className="pt-1 text-sm leading-relaxed text-[#F4F2F8]/75 line-clamp-3">
                      {artist.biography}
                    </p>
                    <p className="pt-2 text-xs text-[#D6C8FF]/80">
                      Concepts: <span className="text-[#F4F2F8]">{linkedEvents.map((e) => e.title).join(' · ')}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
