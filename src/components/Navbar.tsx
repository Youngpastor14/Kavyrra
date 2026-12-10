import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/kavyrraData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const PRIMARY_NAV = [
  { label: 'Experiences', path: '/experiences' },
  { label: 'Artists', path: '/artists' },
  { label: 'Private', path: '/private-events' },
  { label: 'Partnerships', path: '/partnerships' },
  { label: 'Journal', path: '/journal' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-[#F4F2F8]/10 bg-[#09090D]/95">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:gap-8 md:px-8 lg:px-12">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-display text-base font-bold tracking-[0.22em] text-[#F4F2F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D6C8FF] sm:text-lg"
          aria-label="KAVYRRA Home"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-8 text-[13px] lg:text-sm font-medium"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive =
              currentPath === item.path ||
              (item.path === '/experiences' && currentPath.startsWith('/events/')) ||
              (item.path === '/artists' && currentPath.startsWith('/artists/')) ||
              (item.path === '/journal' && currentPath.startsWith('/journal/'));

            return (
              <a
                key={item.path}
                href={`#${item.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F4F2F8] ${
                  isActive ? 'text-[#F4F2F8]' : 'text-[#D6C8FF]/80'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px transition-opacity duration-150 ${
                    isActive
                      ? 'bg-[#7228F5] opacity-100'
                      : 'bg-[#D6C8FF] opacity-0 group-hover:opacity-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="hidden md:inline-flex min-h-[38px] items-center justify-center rounded-sm bg-[#7228F5] px-5 py-2 text-xs font-semibold tracking-wider text-[#F4F2F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8442f7] active:scale-[0.98]"
          >
            Enquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F4F2F8]/18 text-[#F4F2F8] md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#F4F2F8]/10 bg-[#09090D] px-5 py-6 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {[
              ...PRIMARY_NAV,
              { label: 'About KAVYRRA', path: '/about' },
              { label: 'Contact', path: '/contact' },
            ].map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`flex min-h-[46px] items-center justify-between border-b border-[#F4F2F8]/10 py-3 font-display text-lg font-medium transition-colors ${
                    isActive ? 'text-[#D6C8FF]' : 'text-[#F4F2F8]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#D6C8FF]/75">Open</span>
                </a>
              );
            })}
          </nav>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="w-full min-h-[46px] rounded-sm bg-[#7228F5] px-5 py-3 text-sm font-semibold text-[#F4F2F8] transition-colors duration-150 hover:bg-[#8442f7]"
            >
              Start an Enquiry
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
