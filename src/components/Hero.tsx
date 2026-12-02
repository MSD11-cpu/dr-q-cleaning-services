import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-plate', {
          scale: 1.03,
          opacity: 0,
          duration: 1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
    }, heroRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="ambient-illumination-light border-b border-[#B9CBE8]/55 bg-[#F5F7FB] pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Typographic Composition */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="space-y-7">
              {/* Official DR. Q Brand Lockup */}
              <div className="hero-stagger flex items-center gap-4">
                <img
                  src={MEDIA_ASSETS.brand.logo}
                  alt={MEDIA_ASSETS.brand.logoAlt}
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover border border-[#B9CBE8] shrink-0"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#173B78]">
                    Lagos, Nigeria
                  </p>
                  <p className="mt-1 font-display text-sm sm:text-base font-semibold text-[#101827]">
                    {BUSINESS_INFO.brandName}
                  </p>
                </div>
              </div>

              <h1 className="hero-stagger font-display text-[clamp(2.6rem,4.9vw,4.55rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#101827] [text-wrap:balance]">
                Precision cleaning &amp; fumigation for Lagos homes.
              </h1>

              <p className="hero-stagger max-w-lg text-base sm:text-lg leading-relaxed text-[#4A5568]">
                Deep property resets, sofa extraction, residential care, and move-in handovers
                executed with quiet discipline and commercial-grade equipment.
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2.5 bg-[#173B78] px-7 text-sm font-semibold text-[#F5F7FB] transition-colors duration-200 hover:bg-[#102B59] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book via WhatsApp</span>
                </a>

                <a
                  href="#before-after"
                  className="inline-flex h-12 items-center gap-2 border border-[#B9CBE8] bg-white/65 backdrop-blur-xs px-6 text-sm font-semibold text-[#101827] transition-colors duration-200 hover:bg-white hover:border-[#173B78] whitespace-nowrap shrink-0"
                >
                  <span>Explore Services</span>
                  <ArrowDownRight className="h-4 w-4 text-[#173B78]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Verified Operations Contact Strip */}
            <div className="hero-stagger flex flex-col gap-2 border-t border-[#B9CBE8]/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#4A5568]">{BUSINESS_INFO.address}</p>
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173B78] tabular-nums hover:text-[#101827] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Asymmetrical Architectural Photograph with Soft Silver-Blue Illumination */}
          <div className="hero-plate lg:col-span-6 relative">
            <div className="relative overflow-hidden border border-[#B9CBE8]/60 bg-white aspect-[4/4.6] shadow-[0_24px_60px_-28px_rgba(23,59,120,0.22)]">
              <img
                src={MEDIA_ASSETS.hero.mainImage}
                alt={MEDIA_ASSETS.hero.mainAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[50%_55%]"
              />

              {/* Subtle Translucent Glass Provenance Caption */}
              <div className="surface-glass-light absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs px-5 py-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#173B78]">
                  Move-In &amp; Residential Care
                </p>
                <p className="mt-0.5 text-xs text-[#101827]">
                  Isolo, Lekki, Victoria Island, Ikoyi &amp; Ikeja
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
