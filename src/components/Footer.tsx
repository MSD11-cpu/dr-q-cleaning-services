import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

export function Footer() {
  return (
    <footer className="ambient-illumination-dark border-t border-[#B9CBE8]/10 bg-[#0A1424] text-[#F4F7FC]">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-10 border-b border-[#B9CBE8]/20 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-start gap-5 max-w-2xl">
            <img
              src={MEDIA_ASSETS.brand.logo}
              alt={MEDIA_ASSETS.brand.logoAlt}
              className="h-14 w-14 rounded-full object-cover border border-[#B9CBE8]/35 shrink-0"
            />
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8FB7F5]">
                {BUSINESS_INFO.brandName}
              </p>
              <h2 className="mt-2 font-display text-sheen text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.08] tracking-tight">
                {BUSINESS_INFO.spokenMotto}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 bg-[#8FB7F5] px-6 text-sm font-semibold text-[#07111F] transition-colors hover:bg-[#B7D0FA] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.telHref}
              className="inline-flex h-12 items-center gap-2 border border-[#B9CBE8]/25 bg-white/[0.05] px-5 text-sm font-semibold text-[#F4F7FC] transition-colors hover:border-[#8FB7F5] hover:bg-white/[0.1] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-sm text-sm leading-relaxed text-[#A7B7CD]">
              Residential cleaning, move-in handovers, sofa and upholstery extraction,
              post-construction finishing, and targeted fumigation across Lagos.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B9CBE8]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[#F5F7FB]/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#B9CBE8] underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B9CBE8]">
              Lagos Operations
            </p>
            <div className="space-y-2.5 text-sm text-[#F5F7FB]/80">
              <p>{BUSINESS_INFO.address}</p>
              <p className="tabular-nums">
                <a href={BUSINESS_INFO.telHref} className="hover:text-[#B9CBE8]">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F7FB] hover:text-[#B9CBE8] underline-offset-4 hover:underline"
                >
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#B9CBE8]/15 pt-6 text-xs text-[#B9CBE8]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All rights reserved.</p>
          <p>Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
