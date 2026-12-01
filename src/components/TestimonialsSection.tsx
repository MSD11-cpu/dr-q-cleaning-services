import { ArrowUpRight, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/booking';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-b border-[#111C18]/10 bg-[#FBF9F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F513E]">
              Client Trust &amp; Verified Proof
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-tight text-[#111C18] [text-wrap:balance]">
              Verified on Google Maps &amp; backed by field footage.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4B5B54]">
              Rather than publishing unverified quotes, we point every prospective client directly
              to our verified Google Maps profile and unedited on-site walkthrough footage.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Google Maps Verified Listing Card */}
            <div className="flex flex-col justify-between border border-[#111C18]/12 bg-white p-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F513E]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Google Maps Listing</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#111C18]">
                  Read Verified Client Reviews
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5B54]">
                  Inspect client feedback, project categories, and photo updates directly on our
                  verified Isolo, Lagos business profile.
                </p>
              </div>
              <div className="mt-7">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 bg-[#0B2B22] px-5 text-xs font-semibold text-[#FBF9F5] transition-colors hover:bg-[#124033] whitespace-nowrap shrink-0"
                >
                  <span>Open Google Maps Reviews</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Direct Field Commitment & References Card */}
            <div className="flex flex-col justify-between border border-[#111C18]/12 bg-[#F1EDE4] p-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F513E]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Field Standard &amp; References</span>
                </div>
                <blockquote className="mt-4 font-display text-2xl italic leading-snug text-[#111C18]">
                  &ldquo;{BUSINESS_INFO.spokenMotto}&rdquo;
                </blockquote>
                <p className="mt-3 text-xs font-medium text-[#4B5B54]">
                  DR. Q Field Lead &middot; Recorded On-Site in Lagos
                </p>
              </div>
              <div className="mt-7">
                <a
                  href={buildWhatsAppUrl(
                    'Hello DR. Q Cleaning Services, could you share recent project references relevant to my property?'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 border border-[#0B2B22] px-5 text-xs font-semibold text-[#0B2B22] transition-colors hover:bg-[#0B2B22] hover:text-[#FBF9F5] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request References on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
