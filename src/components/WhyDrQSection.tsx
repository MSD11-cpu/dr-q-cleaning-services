import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { BUSINESS_INFO, WHY_DRQ_PILLARS } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

export function WhyDrQSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.why-reveal', {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="why-drq"
      ref={sectionRef}
      className="scroll-mt-20 ambient-illumination-light border-b border-[#B9CBE8]/55 bg-[#F5F7FB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Statement + Crew Visual */}
          <div className="why-reveal lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#173B78]">
                Why DR. Q
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#101827] [text-wrap:balance]">
                Disciplined execution on every visit.
              </h2>
              <p className="mt-5 font-display text-xl sm:text-2xl font-medium text-[#173B78] border-t border-[#B9CBE8]/75 pt-5">
                &ldquo;{BUSINESS_INFO.spokenMotto}&rdquo;
              </p>
            </div>

            <figure>
              <div className="aspect-[4/4.6] w-full overflow-hidden border border-[#B9CBE8]/60 bg-white">
                <img
                  src={MEDIA_ASSETS.whyDrQ.crewImage}
                  alt={MEDIA_ASSETS.whyDrQ.crewAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_25%]"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#4A5568]">
                Uniformed {BUSINESS_INFO.brandName} crew finishing tiled interiors in Lagos.
              </figcaption>
            </figure>
          </div>

          {/* Right Principles List */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="divide-y divide-[#B9CBE8]/70 border-t border-b border-[#B9CBE8]/70">
              {WHY_DRQ_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="why-reveal grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="sm:col-span-2 text-xs font-semibold text-[#173B78] tabular-nums">
                    {pillar.index}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#101827]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#4A5568]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Translucent Soft Glass Address Strip */}
            <div className="why-reveal surface-glass-light flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#173B78]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#101827]">{BUSINESS_INFO.address}</p>
                  <p className="mt-1 text-xs text-[#4A5568]">
                    Dispatching across {BUSINESS_INFO.serviceArea}
                  </p>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173B78] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>Verified Google Listing</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
