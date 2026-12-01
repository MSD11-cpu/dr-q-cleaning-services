import { ArrowUpRight, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/booking';

export function TrustSection() {
  return (
    <section
      id="trust"
      className="border-b border-[#0A0A0C]/10 bg-[#F4F6FA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0049FC]">
              Verified Presence
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#0A0A0C] [text-wrap:balance]">
              Backed by our Google Maps profile &amp; real site footage.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4E5664]">
              We publish only verifiable information—inspect our Lagos Google Maps listing or
              request references directly from our team on WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="flex flex-col justify-between border border-[#0A0A0C]/12 bg-white p-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0049FC]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Google Maps Profile</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#0A0A0C]">
                  View Verified Listing &amp; Photos
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5664]">
                  Check our Isolo location pin, photo updates, and public Google Maps client
                  activity directly.
                </p>
              </div>
              <div className="mt-7">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 bg-[#0A0A0C] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#0049FC] whitespace-nowrap shrink-0"
                >
                  <span>Open Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-[#0A0A0C]/12 bg-white p-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0049FC]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Field Commitment</span>
                </div>
                <blockquote className="mt-4 font-display text-2xl font-bold leading-snug text-[#0A0A0C]">
                  &ldquo;{BUSINESS_INFO.spokenMotto}&rdquo;
                </blockquote>
                <p className="mt-3 text-xs font-medium text-[#4E5664]">
                  DR. Q Field Lead &middot; Lagos Site Walkthrough
                </p>
              </div>
              <div className="mt-7">
                <a
                  href={buildWhatsAppUrl(
                    'Hello DR. Q Cleaning & Fumigation Services, could you share recent work examples relevant to my property?'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 border border-[#0A0A0C] px-5 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#0049FC] hover:border-[#0049FC] hover:text-white whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request Work Examples</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
