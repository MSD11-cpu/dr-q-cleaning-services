import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/booking';

export function Footer() {
  return (
    <footer className="bg-[#061813] text-[#FBF9F5]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20">
        {/* Prominent Footer Conversion & Contact Bar */}
        <div className="flex flex-col gap-8 border-b border-[#FBF9F5]/15 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B5945B]">
              {BUSINESS_INFO.fullRegisteredStyle}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-tight text-[#FBF9F5]">
              Ready for a spotless residence or workspace in Lagos?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 bg-[#FBF9F5] px-6 text-sm font-semibold text-[#0B2B22] transition-colors hover:bg-[#EFECE4] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS_INFO.telHref}
              className="inline-flex h-12 items-center gap-2 border border-[#FBF9F5]/25 px-5 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Directly</span>
            </a>
          </div>
        </div>

        {/* Footer Directory */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-2xl font-semibold text-[#FBF9F5]">
              {BUSINESS_INFO.brandName}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#D8D3C6]">
              Residential deep cleaning, post-construction finishing, upholstery and rug
              extraction, window detailing, and fumigation across Lagos.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B5945B]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[#D8D3C6]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#FBF9F5] underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B5945B]">
              Verified Contact
            </p>
            <div className="space-y-2.5 text-sm text-[#D8D3C6]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#B5945B]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="tabular-nums">
                <a href={BUSINESS_INFO.telHref} className="hover:text-white">
                  {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.phoneInternational})
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#FBF9F5] underline-offset-4 hover:underline"
                >
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#FBF9F5]/10 pt-6 text-xs text-[#D8D3C6]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All rights reserved.</p>
          <p>{BUSINESS_INFO.studioCredit}</p>
        </div>
      </div>
    </footer>
  );
}
