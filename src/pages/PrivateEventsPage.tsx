import { BRAND, PRIVATE_FORMATS, PRIVATE_PAVILION_IMAGE } from '../data/kavyrraData';
import { MediaVisual } from '../components/MediaVisual';
import { EnquiryForm } from '../components/EnquiryForm';
import { usePageMeta } from '../utils/seo';

export function PrivateEventsPage() {
  usePageMeta({
    title: 'Private Events & Commissions — KAVYRRA',
    description:
      'Commission bespoke private cultural salons, architectural brand launches, and corporate experiences produced by KAVYRRA across Nigeria and international cities.',
    path: '/private-events',
    image: PRIVATE_PAVILION_IMAGE,
  });

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      {/* Hero Split */}
      <section className="border-b border-[#F4F2F8]/10 py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-12 lg:items-center lg:px-10">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/75">
              Private Commissions
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl lg:text-6xl">
              Bespoke Private & Corporate Experiences
            </h1>
            <p className="text-base leading-relaxed text-[#F4F2F8]/75">
              KAVYRRA translates our festival-grade spatial architecture, acoustic engineering, and cultural curation into private, invitation-only environments for global brands, executive retreats, and discerning hosts.
            </p>
            <p className="text-sm text-[#D6C8FF]/75">
              Operating across {BRAND.hubs.join(' · ')}
            </p>
          </div>

          <div className="overflow-hidden rounded-sm border border-[#F4F2F8]/12 lg:col-span-6">
            <MediaVisual
              src={PRIVATE_PAVILION_IMAGE}
              alt="KAVYRRA private pavilion lighting canopy and dark stone dining room"
              title="Private Architectural Pavilion"
              variant="horizon-lattice"
              className="aspect-[16/10] w-full"
            />
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="border-b border-[#F4F2F8]/10 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/75">
            Commission Formats
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F2F8]">
            Tailored Spatial Environments
          </h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {PRIVATE_FORMATS.map((fmt, idx) => (
              <div
                key={fmt.id}
                className="flex flex-col justify-between rounded-sm border border-[#F4F2F8]/10 bg-[#22212D]/35 p-7"
              >
                <div>
                  <p className="font-display text-xs font-semibold tabular-nums text-[#FF593D]">
                    0{idx + 1}. {fmt.setting}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F2F8]">
                    {fmt.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F2F8]/75">
                    {fmt.description}
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-[#F4F2F8]/10 pt-5 text-xs text-[#D6C8FF]/85">
                  {fmt.elements.map((el) => (
                    <li key={el}>— {el}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Commission Enquiry Form */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/75">
              Commission Studio
            </p>
            <h2 className="font-display text-3xl font-bold text-[#F4F2F8]">
              Request a Private Production Brief
            </h2>
            <p className="text-sm leading-relaxed text-[#F4F2F8]/70">
              Every private production begins with a site study, acoustic plan, and visual direction deck tailored to your guest count and architectural setting.
            </p>
            <div className="rounded-sm border border-[#F4F2F8]/10 bg-[#22212D]/30 p-5 text-xs leading-relaxed text-[#D6C8FF]/80 space-y-2">
              <p className="font-semibold text-[#F4F2F8]">Typical Production Scope</p>
              <p>Architectural scenic & lighting design · Sound engineering · Live talent curation · Hospitality & arrival choreography</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultCategory="Private Event Commission"
              heading="Private Event & Corporate Brief"
              description="Provide your preferred destination, approximate scale, and creative vision."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
