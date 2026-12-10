import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/kavyrraData';
import { MediaVisual } from '../components/MediaVisual';
import { usePageMeta } from '../utils/seo';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  usePageMeta({
    title: 'About KAVYRRA — Culture. Music. Experiences.',
    description:
      'Learn the story, pronunciation (kuh-VEER-ah), and architectural philosophy behind KAVYRRA across Lagos, Accra, Dubai, and London.',
    path: '/about',
  });

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      <section className="border-b border-[#F4F2F8]/10 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/75">
            {BRAND.name} ({BRAND.pronunciation}) <span aria-hidden="true">·</span> {BRAND.descriptor}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl lg:text-6xl">
            {BRAND.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F4F2F8]/80 sm:text-lg">
            Born between Lagos and an international circuit of cultural capitals, KAVYRRA exists to build live environments where architectural discipline, sound engineering, and contemporary African & global creativity converge.
          </p>
        </div>
      </section>

      <section className="border-b border-[#F4F2F8]/10 py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-12 lg:items-center lg:px-10">
          <div className="overflow-hidden rounded-sm border border-[#F4F2F8]/12 lg:col-span-6">
            <MediaVisual
              src="/src/assets/images/event_pulse_accra_1796867784895.jpg"
              alt="KAVYRRA kinetic light sculpture inside a brutalist courtyard in Accra"
              title="PULSE Cultural Architecture"
              variant="kinetic-concrete"
              className="aspect-[16/10] w-full"
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#FF593D]">
              Creative Philosophy
            </p>
            <h2 className="font-display text-3xl font-bold text-[#F4F2F8]">
              Designing Atmosphere as Architecture
            </h2>
            <p className="text-sm leading-relaxed text-[#F4F2F8]/75 sm:text-base">
              Too many live events treat space as an afterthought—stacking generic trusses over parking lots and overwhelming guests with uncalibrated volume. KAVYRRA treats darkness, proportion, acoustics, and human flow with the rigor of an architectural studio.
            </p>
            <p className="text-sm leading-relaxed text-[#F4F2F8]/75 sm:text-base">
              Whether staging a waterfront festival in Victoria Island, an intimate sanctuary beneath a refractive prism in Dubai, or a kinetic art exhibition in Accra, every detail serves collective immersion.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#F4F2F8]/10 bg-[#22212D]/25 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <h2 className="font-display text-2xl font-bold text-[#F4F2F8] sm:text-3xl">
            How We Build Each Edition
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01.',
                title: 'Site & Acoustic Study',
                body: 'Every project starts with raw topography, concrete resonance, wind patterns, and sightlines—designing structures native to that exact place.',
              },
              {
                step: '02.',
                title: 'Light & Materiality',
                body: 'Brushed metals, smoked acrylic, basalt stone, and disciplined electric-violet and warm-amber light palettes replace disposable festival decor.',
              },
              {
                step: '03.',
                title: 'Cross-Border Curation',
                body: 'Lineups connect West African producers, live percussionists, and visual artists with international electronic innovators.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-sm border border-[#F4F2F8]/10 bg-[#09090D] p-7"
              >
                <p className="font-display text-sm font-semibold tabular-nums text-[#FF593D]">
                  {item.step}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-[#F4F2F8]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F4F2F8]/70">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/experiences')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#7228F5] px-6 py-3 text-sm font-semibold text-[#F4F2F8] transition-colors hover:bg-[#8442f7]"
            >
              <span>Explore Portfolio Worlds</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[46px] items-center rounded-sm border border-[#F4F2F8]/20 px-6 py-3 text-sm font-semibold text-[#F4F2F8] transition-colors hover:border-[#D6C8FF]"
            >
              <span>Contact Studio</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
