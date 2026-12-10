import { BRAND, PARTNERSHIP_TIERS } from '../data/kavyrraData';
import { EnquiryForm } from '../components/EnquiryForm';
import { usePageMeta } from '../utils/seo';

export function PartnershipsPage() {
  usePageMeta({
    title: 'Partnerships & Collaborations — KAVYRRA',
    description:
      'Partner with KAVYRRA to co-create architectural pavilions, sonic installations, and cultural programming across Nigeria and international cities.',
    path: '/partnerships',
  });

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      <section className="border-b border-[#F4F2F8]/10 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/75">
            Brand Collaborations
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl lg:text-6xl">
            Cultural Partnerships Without Visual Noise
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F4F2F8]/75">
            KAVYRRA does not sell passive banner placements. We partner with design houses, audio technology leaders, and luxury hospitality brands to build physical environments and cultural moments audiences genuinely remember.
          </p>
        </div>
      </section>

      {/* Partnership Pillars */}
      <section className="border-b border-[#F4F2F8]/10 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-3">
            {PARTNERSHIP_TIERS.map((tier, idx) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-sm border border-[#F4F2F8]/10 bg-[#22212D]/40 p-7"
              >
                <div>
                  <p className="font-display text-xs font-semibold tabular-nums text-[#FF593D]">
                    0{idx + 1}. {tier.focus}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F2F8]">
                    {tier.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F2F8]/75">
                    {tier.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F4F2F8]/10 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D6C8FF]/70 mb-3">
                    Integration Architecture
                  </p>
                  <ul className="space-y-2 text-xs text-[#F4F2F8]/80">
                    {tier.deliverables.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Enquiry Form */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/75">
              Partner Desk
            </p>
            <h2 className="font-display text-3xl font-bold text-[#F4F2F8]">
              Collaborate Across Editions
            </h2>
            <p className="text-sm leading-relaxed text-[#F4F2F8]/70">
              Whether aligning with AFTERGLOW in Lagos, NOCTURNE in Dubai, PULSE in Accra, or commissioning a multi-city cultural series, our partnerships team structures custom collaboration frameworks.
            </p>
            <div className="rounded-sm border border-[#F4F2F8]/10 bg-[#22212D]/35 p-5 text-xs space-y-2">
              <p className="text-[#D6C8FF]/70">Direct Partnerships Desk</p>
              <p className="font-display text-base font-semibold text-[#F4F2F8]">
                {BRAND.partnershipsEmail}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultCategory="Brand Partnership"
              heading="Partnership & Sponsorship Enquiry"
              description="Share your brand focus, target territories, and preferred edition alignment."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
