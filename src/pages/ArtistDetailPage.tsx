import { ArrowLeft, ArrowUpRight, Disc3 } from 'lucide-react';
import { ARTISTS, EVENTS } from '../data/kavyrraData';
import { MediaVisual } from '../components/MediaVisual';
import { usePageMeta } from '../utils/seo';

interface ArtistDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ArtistDetailPage({ slug, onNavigate }: ArtistDetailPageProps) {
  const artist = ARTISTS.find((a) => a.slug === slug) ?? ARTISTS[0];
  const associatedEvents = EVENTS.filter((e) =>
    artist.associatedEventSlugs.includes(e.slug)
  );

  usePageMeta({
    title: `${artist.name} — KAVYRRA Artists`,
    description: `${artist.name} (${artist.origin}) — ${artist.discipline}. ${artist.biography}`,
    path: `/artists/${artist.slug}`,
    image: artist.image,
  });

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      <section className="border-b border-[#F4F2F8]/10 py-14 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <button
            type="button"
            onClick={() => onNavigate('/artists')}
            className="mb-8 inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#F4F2F8]/20 px-3.5 py-2 text-xs font-medium text-[#D6C8FF] transition-colors hover:border-[#D6C8FF] hover:text-[#F4F2F8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Artists</span>
          </button>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="overflow-hidden rounded-sm border border-[#F4F2F8]/12 lg:col-span-5">
              <MediaVisual
                src={artist.image}
                alt={`${artist.name} portrait`}
                title={artist.name}
                subtitle={artist.origin}
                variant={artist.visualSignature}
                className="aspect-[3/4] w-full"
              />
            </div>

            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/80">
                  {artist.origin} <span aria-hidden="true">·</span> Portfolio Artist Profile
                </p>
                <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl">
                  {artist.name}
                </h1>
                <p className="mt-2 font-display text-lg text-[#FF593D]">
                  {artist.discipline}
                </p>
              </div>

              <div className="space-y-4 border-t border-[#F4F2F8]/10 pt-6">
                <h2 className="font-display text-xl font-bold text-[#F4F2F8]">
                  Biography
                </h2>
                <p className="text-base leading-relaxed text-[#F4F2F8]/80">
                  {artist.biography}
                </p>
                <p className="text-sm leading-relaxed text-[#F4F2F8]/65">
                  {artist.creativePractice}
                </p>
              </div>

              <div className="rounded-sm border border-[#F4F2F8]/10 bg-[#22212D]/40 p-5 flex items-start gap-3">
                <Disc3 className="mt-0.5 h-5 w-5 shrink-0 text-[#7228F5]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D6C8FF]">
                    Performance Format
                  </p>
                  <p className="mt-1 text-sm text-[#F4F2F8]">
                    {artist.featuredSoundtrackNote}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#F4F2F8]/10 pt-8">
                <h2 className="font-display text-xl font-bold text-[#F4F2F8]">
                  Associated KAVYRRA Experiences
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {associatedEvents.map((ev) => (
                    <article
                      key={ev.slug}
                      onClick={() => onNavigate(`/events/${ev.slug}`)}
                      className="group cursor-pointer rounded-sm border border-[#F4F2F8]/10 bg-[#22212D]/35 p-5 transition-colors hover:border-[#7228F5]"
                    >
                      <p className="text-xs text-[#D6C8FF]/75">
                        {ev.location} <span aria-hidden="true">·</span> {ev.category}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <h3 className="font-display text-xl font-bold text-[#F4F2F8]">
                          {ev.title}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 text-[#D6C8FF] group-hover:text-[#F4F2F8]" />
                      </div>
                      <p className="mt-2 text-xs text-[#F4F2F8]/65">{ev.subtitle}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
