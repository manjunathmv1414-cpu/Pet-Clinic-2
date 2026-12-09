import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VesperaLogo } from './BrandVisuals';

interface NavigationProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Veterinarians', path: '/team' },
  { label: 'Resources', path: '/resources' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export function Navigation({ currentPath, onNavigate }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-2.5 sm:px-5 lg:px-8 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex max-w-[1360px] items-center justify-between gap-4 lg:gap-8 rounded-2xl px-4 sm:px-6 py-3 transition-all duration-200 ${
          scrolled
            ? 'bg-[#F5F1E8]/95 backdrop-blur-md border border-[#5F464B]/18 shadow-[0_8px_30px_rgba(20,27,58,0.08)]'
            : 'bg-[#F5F1E8]/90 backdrop-blur-sm border border-[#5F464B]/12'
        }`}
      >
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2"
          aria-label="Vespera Veterinary Clinic Home"
        >
          <VesperaLogo variant="dark" />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-[0.9rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-[#141B3A]'
                    : 'text-[#5F464B] hover:text-[#141B3A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#F2A541] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/book"
            onClick={(e) => handleLinkClick(e, '/book')}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#F2A541] px-4 py-2.5 text-[0.875rem] font-semibold text-[#141B3A] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#e5952f] active:scale-[0.98]"
          >
            Book Appointment
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#5F464B]/20 text-[#141B3A] hover:bg-[#141B3A]/5 transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="pointer-events-auto mx-auto mt-2 max-w-[1360px] rounded-2xl border border-[#5F464B]/18 bg-[#F5F1E8] p-5 shadow-[0_18px_40px_rgba(20,27,58,0.14)] lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#141B3A] text-[#F5F1E8]'
                      : 'text-[#141B3A] hover:bg-[#141B3A]/6'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <a
              href="/facilities"
              onClick={(e) => handleLinkClick(e, '/facilities')}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                isActive('/facilities')
                  ? 'bg-[#141B3A] text-[#F5F1E8]'
                  : 'text-[#5F464B] hover:bg-[#141B3A]/6 hover:text-[#141B3A]'
              }`}
            >
              <span>Facilities &amp; Gallery</span>
            </a>
            <a
              href="/faq"
              onClick={(e) => handleLinkClick(e, '/faq')}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                isActive('/faq')
                  ? 'bg-[#141B3A] text-[#F5F1E8]'
                  : 'text-[#5F464B] hover:bg-[#141B3A]/6 hover:text-[#141B3A]'
              }`}
            >
              <span>Frequently Asked Questions</span>
            </a>
          </nav>
          <div className="mt-4 pt-4 border-t border-[#5F464B]/15">
            <a
              href="/book"
              onClick={(e) => handleLinkClick(e, '/book')}
              className="flex w-full items-center justify-center rounded-xl bg-[#F2A541] px-5 py-3.5 text-sm font-semibold text-[#141B3A] transition-colors hover:bg-[#e5952f]"
            >
              Book an Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
