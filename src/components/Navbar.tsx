import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X, MapPin } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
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
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-[#07111F]/78 backdrop-blur-xl ${
          scrolled
            ? 'border-b border-white/10 shadow-[0_8px_30px_-16px_rgba(0,0,0,0.5)]'
            : 'border-b border-white/10'
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 xl:px-8 lg:gap-6 xl:gap-8">
          {/* Zone 1: Original circular logo + FULL business name, readable at every viewport */}
          <a
            href="#top"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0 transition-opacity hover:opacity-85"
          >
            <img
              src={MEDIA_ASSETS.brand.logo}
              alt={MEDIA_ASSETS.brand.logoAlt}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover border border-white/25 shrink-0"
            />
            <span className="font-display text-[12.5px] sm:text-sm xl:text-[15px] font-semibold leading-[1.18] tracking-tight text-white max-w-[215px] sm:max-w-none sm:whitespace-nowrap">
              {BUSINESS_INFO.brandName}
            </span>
          </a>

          {/* Zone 2: Refined single-line editorial navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-7 text-[13px] xl:text-sm font-medium text-white/80"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#9BBDF2] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#9BBDF2] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Deep Royal Blue primary action + mobile drawer toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-cta hidden lg:inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold tracking-wide text-white transition duration-300 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#07111F]">
                <MessageCircle className="h-3 w-3 text-[#25D366]" aria-hidden="true" />
              </span>
              <span>Book via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex lg:hidden items-center justify-center h-10 w-10 border border-[#B9CBE8]/30 bg-white/[0.06] text-[#F4F7FC] transition-colors hover:border-[#8FB7F5] hover:bg-white/[0.12]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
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
          className="absolute inset-0 bg-[#101827]/72 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`relative ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#101827] text-[#F5F7FB] p-7 transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-[#B9CBE8]/20 pb-5">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={MEDIA_ASSETS.brand.logo}
                  alt={MEDIA_ASSETS.brand.logoAlt}
                  className="h-9 w-9 rounded-full object-cover border border-[#B9CBE8]/40 shrink-0"
                />
                <span className="font-display text-xs font-semibold leading-snug tracking-tight text-[#F5F7FB]">
                  {BUSINESS_INFO.brandName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#B9CBE8]/30 text-[#F5F7FB] hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Section Links" className="mt-9 flex flex-col">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-[#B9CBE8]/15 py-5 text-[#F5F7FB] hover:text-[#B9CBE8] transition-colors"
                >
                  <span className="font-display text-2xl font-medium">{link.label}</span>
                  <span className="text-xs text-[#B9CBE8]/55 tabular-nums">0{idx + 1}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4 border-t border-[#B9CBE8]/20 pt-6">
            <p className="flex items-start gap-2.5 text-xs text-[#B9CBE8]/80 leading-relaxed">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#B9CBE8]" aria-hidden="true" />
              <span>{BUSINESS_INFO.address}</span>
            </p>

            <div className="grid grid-cols-1 gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="neon-cta flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#07111F]">
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                </span>
                <span>Book via WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.telHref}
                className="flex h-12 items-center justify-center gap-2 border border-[#B9CBE8]/35 px-5 text-sm font-medium text-[#F5F7FB] hover:bg-white/10 transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
