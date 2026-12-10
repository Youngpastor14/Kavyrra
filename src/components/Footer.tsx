import { BRAND } from '../data/kavyrraData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const link = (path: string, label: string) => (
    <a
      href={`#${path}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(path);
      }}
      className="inline-flex min-h-[32px] items-center text-sm text-[#D6C8FF]/80 transition-colors duration-150 hover:text-[#F4F2F8]"
    >
      {label}
    </a>
  );

  return (
    <footer className="border-t border-[#F4F2F8]/12 bg-[#09090D] text-[#F4F2F8]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold tracking-[0.22em] text-[#F4F2F8] sm:text-2xl">
              {BRAND.name}
            </p>
            <p className="text-sm font-medium text-[#D6C8FF]">
              {BRAND.pronunciation} · {BRAND.descriptor}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#F4F2F8]/75">
              {BRAND.tagline} Immersive music festivals, architectural nightlife, private salons, and cultural experiences across Nigeria and international destinations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C8FF]/70">
                Universe
              </p>
              <div className="flex flex-col gap-1.5">
                {link('/experiences', 'Experiences')}
                {link('/artists', 'Artists')}
                {link('/about', 'About KAVYRRA')}
                {link('/journal', 'Journal')}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C8FF]/70">
                Commissions
              </p>
              <div className="flex flex-col gap-1.5">
                {link('/private-events', 'Private Events')}
                {link('/partnerships', 'Partnerships')}
                {link('/contact', 'Contact Studio')}
              </div>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C8FF]/70">
                Cultural Hubs
              </p>
              <ul className="space-y-2 text-sm text-[#F4F2F8]/75">
                {BRAND.hubs.map((hub) => (
                  <li key={hub}>{hub}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F4F2F8]/10 pt-8 text-xs text-[#F4F2F8]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} KAVYRRA. Fictional portfolio demonstration of an experiential entertainment brand.
          </p>
          <p>
            Direct Enquiries:{' '}
            <a
              href={`mailto:${BRAND.email}`}
              className="text-[#D6C8FF] underline-offset-4 hover:underline hover:text-[#F4F2F8] transition-colors"
            >
              {BRAND.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
