import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, OPERATIONAL_PILLARS } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

gsap.registerPlugin(ScrollTrigger);

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.approach-card', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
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
      id="approach"
      ref={sectionRef}
      className="border-b border-[#0A0A0C]/10 bg-[#F4F6FA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          {/* Left: Uniformed Team Presence & Standard */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0049FC]">
                Our Standard
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#0A0A0C] [text-wrap:balance]">
                Known across Lagos as Doctor Quality.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4E5664]">
                Every job starts with a uniformed site assessment and finishes with an inspection
                walkthrough. As our field supervisor says on site:{' '}
                <strong className="font-semibold text-[#0A0A0C]">
                  &ldquo;{BUSINESS_INFO.spokenMotto}&rdquo;
                </strong>
              </p>
            </div>

            <div className="overflow-hidden border border-[#0A0A0C]/12 bg-white">
              <div className="aspect-[16/11] w-full overflow-hidden bg-[#0A0A0C]">
                <img
                  src={MEDIA_ASSETS.team.supervisor.src}
                  alt={MEDIA_ASSETS.team.supervisor.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <p className="text-xs text-[#4E5664]">
                  {MEDIA_ASSETS.team.supervisor.caption}
                </p>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0049FC] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: 2x2 Architectural Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="grid grid-cols-1 gap-px bg-[#0A0A0C]/12 border border-[#0A0A0C]/12 sm:grid-cols-2 flex-1">
              {OPERATIONAL_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="approach-card flex flex-col justify-between bg-white p-7 sm:p-8"
                >
                  <div>
                    <span className="text-xs font-bold text-[#0049FC] tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-[#0A0A0C]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4E5664]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0C]/12 pt-6">
              <p className="text-sm text-[#4E5664]">
                Need an inspection or immediate dispatch in Lagos?
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 bg-[#0A0A0C] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#0049FC] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat with Dispatch</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
