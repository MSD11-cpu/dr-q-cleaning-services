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
      className="relative scroll-mt-20 ambient-illumination-deeper border-t border-[#B9CBE8]/10 bg-[#0A1424] text-[#F4F7FC] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          {/* Left Statement + Crew Visual */}
          <div className="why-reveal lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8FB7F5]">
                Why DR. Q
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-sheen [text-wrap:balance]">
                Disciplined execution on every visit.
              </h2>
              <p className="mt-5 font-display text-xl sm:text-2xl font-medium text-sheen border-t border-[#B9CBE8]/15 pt-5">
                &ldquo;{BUSINESS_INFO.spokenMotto}&rdquo;
              </p>
            </div>

            <figure className="group overflow-hidden border border-[#B9CBE8]/20 bg-[#07111F]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={MEDIA_ASSETS.whyDrQ.crewImage}
                  alt={MEDIA_ASSETS.whyDrQ.crewAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_55%] transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="border-t border-[#B9CBE8]/12 px-4 py-3 text-xs leading-relaxed text-[#8CA0BC]">
                {MEDIA_ASSETS.whyDrQ.crewCaption}
              </figcaption>
            </figure>
          </div>


          {/* Right Principles List */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="divide-y divide-[#B9CBE8]/15 border-t border-b border-[#B9CBE8]/15">
              {WHY_DRQ_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="why-reveal grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="sm:col-span-2 text-xs font-semibold text-[#8FB7F5] tabular-nums">
                    {pillar.index}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F4F7FC]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#A7B7CD]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Translucent Dark Glass Address Strip */}
            <div className="why-reveal surface-glass-dark flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#8FB7F5]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#F4F7FC]">{BUSINESS_INFO.address}</p>
                  <p className="mt-1 text-xs text-[#8CA0BC]">
                    Dispatching across {BUSINESS_INFO.serviceArea}
                  </p>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8FB7F5] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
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
