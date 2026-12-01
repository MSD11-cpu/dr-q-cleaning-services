import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

export function Footer() {
  return (
    <footer className="bg-[#0A0A0C] text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20">
        {/* Prominent Footer Conversion & Brand Banner */}
        <div className="flex flex-col gap-8 border-b border-white/15 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-start gap-5 max-w-2xl">
            <img
              src={MEDIA_ASSETS.brand.logo}
              alt={MEDIA_ASSETS.brand.logoAlt}
              className="h-16 w-16 rounded-full object-cover border border-white/25 shrink-0"
            />
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#6694FF]">
                {BUSINESS_INFO.brandName}
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-tight text-white">
                Book cleaning or fumigation across Lagos today.
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 bg-[#0049FC] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0039CC] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.telHref}
              className="inline-flex h-12 items-center gap-2 border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0A0A0C] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Footer Directory */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold text-white">
              {BUSINESS_INFO.brandName}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Residential cleaning, move-in cleaning, sofa and upholstery extraction,
              post-construction finishing, window detailing, and targeted fumigation in Lagos,
              Nigeria.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6694FF]">
              Sections
            </p>
            <ul className="space-y-2 text-sm text-white/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6694FF]">
              Contact Information
            </p>
            <div className="space-y-2.5 text-sm text-white/75">
              <p className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0049FC]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="tabular-nums">
                <a href={BUSINESS_INFO.telHref} className="hover:text-white">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white hover:text-[#6694FF] underline-offset-4 hover:underline"
                >
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All rights reserved.</p>
          <p>Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
