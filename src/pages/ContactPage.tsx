import { Globe2, Mail, MapPin } from 'lucide-react';
import { BRAND } from '../data/kavyrraData';
import { EnquiryForm } from '../components/EnquiryForm';
import { usePageMeta } from '../utils/seo';

export function ContactPage() {
  usePageMeta({
    title: 'Contact Studio — KAVYRRA',
    description:
      'Connect with KAVYRRA for private commissions, brand partnerships, festival programming, or editorial enquiries across Lagos, Accra, Dubai, and London.',
    path: '/contact',
  });

  return (
    <div className="bg-[#09090D] pt-16 text-[#F4F2F8]">
      <section className="border-b border-[#F4F2F8]/10 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]/75">
            Contact Studio
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-[#F4F2F8] sm:text-5xl lg:text-6xl">
            Let’s Shape an Extraordinary Space
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F4F2F8]/75">
            Reach our creative production, partnerships, and hospitality desks directly.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-[#F4F2F8]/10 bg-[#22212D]/35 p-6 space-y-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-[#7228F5]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#D6C8FF]/75">General & Private Concierge</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-display text-base font-semibold text-[#F4F2F8] hover:text-[#D6C8FF]"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-4 w-4 text-[#FF593D]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#D6C8FF]/75">Brand Partnerships</p>
                  <a
                    href={`mailto:${BRAND.partnershipsEmail}`}
                    className="font-display text-base font-semibold text-[#F4F2F8] hover:text-[#D6C8FF]"
                  >
                    {BRAND.partnershipsEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#D6C8FF]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#D6C8FF]/75">Regional Hubs</p>
                  <ul className="mt-1 space-y-1 text-sm text-[#F4F2F8]/80">
                    {BRAND.hubs.map((hub) => (
                      <li key={hub}>{hub}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-[#F4F2F8]/10 bg-[#09090D] p-6 text-xs leading-relaxed text-[#F4F2F8]/60">
              Press Desk: <span className="text-[#D6C8FF]">{BRAND.pressEmail}</span>. Note: KAVYRRA is presented here as a fictional experiential entertainment portfolio demonstration.
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
