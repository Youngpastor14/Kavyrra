import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ExternalLink,
  MapPin,
  Share2,
} from 'lucide-react';
import { ARTISTS, EVENTS } from '../data/kavyrraData';
import { MediaVisual } from '../components/MediaVisual';
import { usePageMeta } from '../utils/seo';

interface EventDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function EventDetailPage({ slug, onNavigate }: EventDetailPageProps) {
  const event = EVENTS.find((e) => e.slug === slug) ?? EVENTS[0];

  const [selectedTierId, setSelectedTierId] = useState(
    event.ticketCategories[0]?.id ?? ''
  );
  const [ticketPortalUrl, setTicketPortalUrl] = useState(event.defaultTicketUrl);
  const [showPortalConfig, setShowPortalConfig] = useState(false);
  const [urlDraft, setUrlDraft] = useState(event.defaultTicketUrl);
  const [copiedShare, setCopiedShare] = useState(false);
  const [portalNotice, setPortalNotice] = useState<string | null>(null);

  useEffect(() => {
    setSelectedTierId(event.ticketCategories[0]?.id ?? '');
    setTicketPortalUrl(event.defaultTicketUrl);
    setUrlDraft(event.defaultTicketUrl);
    setShowPortalConfig(false);
    setPortalNotice(null);
  }, [event]);

  usePageMeta({
    title: `${event.title} (${event.location}) — KAVYRRA`,
    description: `${event.concept} ${event.subtitle} in ${event.location}.`,
    path: `/events/${event.slug}`,
    image: event.image,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: `${event.title} — ${event.subtitle}`,
      description: event.description,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: event.venue,
        address: event.location,
      },
      organizer: {
        '@type': 'Organization',
        name: 'KAVYRRA',
      },
    },
  });

  const performingArtists = ARTISTS.filter((a) =>
    event.artistSlugs.includes(a.slug)
  );
  const relatedEvents = EVENTS.filter((e) => e.slug !== event.slug).slice(0, 3);
  const selectedTier =
    event.ticketCategories.find((t) => t.id === selectedTierId) ??
    event.ticketCategories[0];

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `KAVYRRA — ${event.title}`,
          text: `${event.title} in ${event.location}: ${event.concept}`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      setCopiedShare(false);
    }
  };

  const handleSaveTicketUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlDraft.trim();
    if (!trimmed) return;
    setTicketPortalUrl(trimmed);
    setShowPortalConfig(false);
    setPortalNotice('External ticket portal destination updated.');
  };

  const handleTicketAction = () => {
    if (ticketPortalUrl.startsWith('/')) {
      onNavigate(ticketPortalUrl);
      return;
    }
    setPortalNotice(
      `Configured external ticketing destination (${selectedTier?.name}): ${ticketPortalUrl}. Portfolio demonstration — no live checkout or seat inventory is simulated.`
    );
  };

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      {/* Full-Screen Event Artwork Hero */}
      <section className="relative min-h-[74vh] w-full overflow-hidden border-b border-[#F4F2F8]/10 flex items-end">
        <div className="absolute inset-0">
          <MediaVisual
            src={event.image}
            alt={`${event.title} full-screen architectural event artwork in ${event.location}`}
            title={event.title}
            subtitle={event.location}
            variant={event.visualTheme}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-[#09090D]/58 to-[#09090D]/30"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-24 md:px-8 lg:px-12 lg:pb-18">
          <button
            type="button"
            onClick={() => onNavigate('/experiences')}
            className="mb-8 inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#F4F2F8]/22 bg-[#09090D]/80 px-3.5 py-2 text-xs font-medium text-[#D6C8FF] transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#F4F2F8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Experiences</span>
          </button>

          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]">
            {event.category} <span aria-hidden="true">·</span> Portfolio Concept
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F4F2F8] sm:text-6xl lg:text-7xl">
            {event.title}
          </h1>
          <p className="mt-3 max-w-2xl font-display text-lg text-[#D6C8FF] sm:text-2xl">
            {event.subtitle}
          </p>

          {/* Metadata Strip + Share Controls */}
          <div className="mt-8 flex flex-col gap-5 border-t border-[#F4F2F8]/15 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="grid gap-4 sm:grid-cols-3 lg:gap-8 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF593D]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#D6C8FF]/80">Destination & Venue</p>
                  <p className="font-medium text-[#F4F2F8]">{event.location}</p>
                  <p className="text-xs text-[#F4F2F8]/70">{event.venue}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#7228F5]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#D6C8FF]/80">{event.dateFieldLabel}</p>
                  <p className="font-medium text-[#F4F2F8]">{event.dateWindow}</p>
                  <p className="text-xs text-[#F4F2F8]/70">{event.durationFormat}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-[#D6C8FF]/80">Concept Thesis</p>
                <p className="text-sm text-[#F4F2F8]/88">{event.concept}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#F4F2F8]/22 bg-[#09090D]/80 px-4 py-2 text-xs font-semibold text-[#F4F2F8] transition-colors duration-150 hover:border-[#D6C8FF]"
              >
                {copiedShare ? (
                  <>
                    <Check className="h-4 w-4 text-[#D6C8FF]" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" />
                    <span>Share Event</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Split — Architectural Dossier (Access Formats appear early on Tablet/Mobile) */}
      <section className="py-14 md:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-8 lg:grid-cols-12 lg:px-12">
          {/* Access Formats Column (Ordered second on desktop, first right after overview on mobile/tablet via order classes) */}
          <aside className="order-1 lg:order-2 lg:col-span-5">
            <div className="lg:sticky lg:top-24 lg:border-l lg:border-[#F4F2F8]/12 lg:pl-10 space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                  Access Formats
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F2F8] sm:text-3xl">
                  Ticket Categories
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#F4F2F8]/72">
                  Select an experience tier to review access details. Fulfillment and release timing are handled via the external ticketing portal.
                </p>
              </div>

              <div
                className="divide-y divide-[#F4F2F8]/12 border-y border-[#F4F2F8]/12"
                role="radiogroup"
                aria-label="Ticket categories"
              >
                {event.ticketCategories.map((tier) => {
                  const selected = tier.id === selectedTier?.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        setSelectedTierId(tier.id);
                        setPortalNotice(null);
                      }}
                      className={`w-full text-left py-4 px-3 transition-colors duration-150 ${
                        selected ? 'bg-[#22212D]/45' : 'hover:bg-[#22212D]/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-bold text-[#F4F2F8]">
                          {tier.name}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            selected ? 'text-[#FF593D]' : 'text-[#D6C8FF]/80'
                          }`}
                        >
                          {tier.accessLevel}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#F4F2F8]/75">
                        {tier.description}
                      </p>
                      {selected && (
                        <ul className="mt-3 space-y-1 pt-2 text-xs text-[#D6C8FF]/90">
                          {tier.inclusions.map((inc) => (
                            <li key={inc}>— {inc}</li>
                          ))}
                        </ul>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={handleTicketAction}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-sm bg-[#7228F5] px-6 py-3 text-sm font-semibold text-[#F4F2F8] transition-colors duration-150 hover:bg-[#8442f7]"
                >
                  <span>
                    {ticketPortalUrl.startsWith('/')
                      ? 'Request Private Proposal'
                      : 'Continue to Ticket Portal'}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </button>

                {portalNotice && (
                  <div
                    role="status"
                    className="rounded-sm border border-[#7228F5]/45 bg-[#22212D]/50 p-3.5 text-xs leading-relaxed text-[#D6C8FF]"
                  >
                    {portalNotice}
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between text-xs text-[#F4F2F8]/55">
                  <span className="truncate max-w-[230px]" title={ticketPortalUrl}>
                    Portal: {ticketPortalUrl}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPortalConfig((prev) => !prev)}
                    className="text-[#D6C8FF]/80 underline-offset-4 hover:underline hover:text-[#F4F2F8] shrink-0"
                  >
                    {showPortalConfig ? 'Close settings' : 'Edit portal URL'}
                  </button>
                </div>

                {showPortalConfig && (
                  <form
                    onSubmit={handleSaveTicketUrl}
                    className="border-t border-[#F4F2F8]/12 pt-3 space-y-2.5"
                  >
                    <label
                      htmlFor="ticket-portal-url"
                      className="block text-xs font-medium text-[#D6C8FF]"
                    >
                      Configurable External Ticket Destination
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="ticket-portal-url"
                        type="text"
                        value={urlDraft}
                        onChange={(e) => setUrlDraft(e.target.value)}
                        className="flex-1 min-h-[40px] rounded-sm border border-[#F4F2F8]/18 bg-[#09090D] px-3 py-1.5 text-xs text-[#F4F2F8] focus:border-[#7228F5] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="min-h-[40px] rounded-sm bg-[#22212D] px-4 py-1.5 text-xs font-semibold text-[#F4F2F8] hover:bg-[#7228F5] transition-colors"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </aside>

          {/* Narrative, Highlights & Artists Column */}
          <div className="order-2 lg:order-1 space-y-14 lg:col-span-7">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                Architectural Overview
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F2F8] sm:text-3xl">
                The Experience
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#F4F2F8]/84">
                {event.description}
              </p>
            </div>

            {/* Event Highlights — Clean Hairline Grid */}
            <div className="border-t border-[#F4F2F8]/12 pt-10">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                Spatial & Cultural Elements
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F2F8]">
                Event Highlights
              </h2>
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                {event.highlights.map((hl, idx) => (
                  <div key={hl.title} className="border-t border-[#F4F2F8]/12 pt-4">
                    <p className="font-display text-xs font-semibold tabular-nums text-[#FF593D]">
                      0{idx + 1}.
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#F4F2F8]">
                      {hl.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F4F2F8]/75">
                      {hl.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Artists & Performers */}
            <div className="border-t border-[#F4F2F8]/12 pt-10">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/85">
                Curatorial Roster (Portfolio Concept)
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F2F8]">
                Featured Artists & Performers
              </h2>
              <div className="mt-6 divide-y divide-[#F4F2F8]/12 border-y border-[#F4F2F8]/12">
                {performingArtists.map((artist) => (
                  <button
                    key={artist.slug}
                    type="button"
                    onClick={() => onNavigate(`/artists/${artist.slug}`)}
                    className="group flex w-full items-center gap-4 py-4 text-left transition-colors hover:bg-[#22212D]/25 px-2 focus-visible:outline-none"
                  >
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-sm">
                      <MediaVisual
                        src={artist.image}
                        alt={artist.name}
                        title={artist.name}
                        variant={artist.visualSignature}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#D6C8FF]/80">{artist.origin}</p>
                      <h3 className="mt-0.5 font-display text-lg font-bold text-[#F4F2F8] truncate group-hover:text-[#D6C8FF]">
                        {artist.name}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-[#F4F2F8]/72 truncate">
                        {artist.discipline}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D6C8FF]" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Events */}
      <section className="border-t border-[#F4F2F8]/10 bg-[#09090D] py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <h2 className="font-display text-2xl font-bold text-[#F4F2F8] sm:text-3xl">
            Related Experiences
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {relatedEvents.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate(`/events/${rel.slug}`)}
                className="group block w-full text-left focus-visible:outline-none"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm">
                  <MediaVisual
                    src={rel.image}
                    alt={`${rel.title} — ${rel.location}`}
                    title={rel.title}
                    variant={rel.visualTheme}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-4 border-b border-[#F4F2F8]/10 pb-4">
                  <p className="text-xs text-[#D6C8FF]/80">
                    {rel.location} <span aria-hidden="true">·</span> {rel.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#F4F2F8] group-hover:text-[#D6C8FF] transition-colors duration-150">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#F4F2F8]/72">{rel.concept}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
