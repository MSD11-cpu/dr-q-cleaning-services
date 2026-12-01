import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X, MapPin } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/booking';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl();

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#111C18]/10 text-[#111C18]'
            : 'bg-gradient-to-b from-[#061813]/75 to-transparent text-[#FBF9F5]'
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 py-4 sm:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            {BUSINESS_INFO.shortMark}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-200 hover:after:w-full ${
                  scrolled
                    ? 'text-[#111C18]/80 hover:text-[#0B2B22] after:bg-[#0B2B22]'
                    : 'text-[#FBF9F5]/90 hover:text-white after:bg-[#FBF9F5]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 ${
                scrolled
                  ? 'bg-[#0B2B22] text-[#FBF9F5] hover:bg-[#124033]'
                  : 'bg-[#FBF9F5] text-[#0B2B22] hover:bg-[#EFECE4]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className={`inline-flex lg:hidden items-center justify-center h-11 w-11 border transition-colors ${
                scrolled
                  ? 'border-[#111C18]/15 text-[#111C18] hover:bg-[#111C18]/5'
                  : 'border-[#FBF9F5]/25 text-[#FBF9F5] hover:bg-white/10'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#061813]/75 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`relative ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#0B2B22] text-[#FBF9F5] p-6 sm:p-8 shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#FBF9F5]/15 pb-5">
              <span className="font-display text-2xl font-semibold tracking-tight">
                {BUSINESS_INFO.brandName}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#FBF9F5]/20 text-[#FBF9F5] hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Section Links" className="mt-8 flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-[#FBF9F5]/10 py-4 text-lg font-medium text-[#FBF9F5]/90 hover:text-white transition-colors"
                >
                  <span className="font-display text-2xl">{link.label}</span>
                  <span className="text-xs text-[#FBF9F5]/45 tabular-nums">0{idx + 1}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4 border-t border-[#FBF9F5]/15 pt-6">
            <div className="flex items-start gap-2.5 text-xs text-[#FBF9F5]/75 leading-relaxed">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#B5945B]" aria-hidden="true" />
              <span>{BUSINESS_INFO.address}</span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex h-12 items-center justify-center gap-2 bg-[#FBF9F5] px-5 text-sm font-semibold text-[#0B2B22] hover:bg-[#EFECE4] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.telHref}
                className="flex h-12 items-center justify-center gap-2 border border-[#FBF9F5]/25 px-5 text-sm font-medium text-[#FBF9F5] hover:bg-white/10 transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
