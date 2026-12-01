import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-animate', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.to('.about-parallax', {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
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
      id="about"
      ref={sectionRef}
      className="border-b border-[#111C18]/10 bg-[#FBF9F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          {/* Left Column: Primary Architectural Residence Photo */}
          <div className="about-animate lg:col-span-6 flex flex-col">
            <div className="relative flex-1 overflow-hidden bg-[#EFECE4] aspect-[4/5] lg:aspect-auto lg:min-h-[560px]">
              <img
                src={MEDIA_ASSETS.intro.luxuryResidence.src}
                alt={MEDIA_ASSETS.intro.luxuryResidence.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="about-parallax h-[108%] w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#4B5B54]">
              <span>{MEDIA_ASSETS.intro.luxuryResidence.caption}</span>
              <span className="shrink-0">{MEDIA_ASSETS.intro.luxuryResidence.locationLabel}</span>
            </div>
          </div>

          {/* Right Column: Editorial Introduction & Team Inspection Frame */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="about-animate">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F513E]">
                About DR. Q Cleaning Services
              </p>

              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-tight text-[#111C18] [text-wrap:balance]">
                Known across Lagos as Doctor Quality—because every corner is finished for inspection.
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#4B5B54]">
                Operating out of Isolo and serving homes and commercial spaces across Lagos,{' '}
                <strong className="font-semibold text-[#111C18]">
                  {BUSINESS_INFO.fullRegisteredStyle}
                </strong>{' '}
                pairs trained field technicians with industrial extraction, rotary rug equipment,
                and safe fumigation protocols.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#4B5B54]">
                Whether preparing a newly built multi-level residence for handover or restoring an
                occupied family apartment, our work follows one standard voiced directly by our team
                lead on site:{' '}
                <em className="font-display text-lg text-[#0B2B22]">
                  &ldquo;{BUSINESS_INFO.spokenMotto}&rdquo;
                </em>
              </p>
            </div>

            {/* Verified Field Team Inset + Google Maps Link */}
            <div className="about-animate border-t border-[#111C18]/10 pt-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-5 overflow-hidden bg-[#EFECE4] aspect-[4/3]">
                  <img
                    src={MEDIA_ASSETS.intro.teamLead.src}
                    alt={MEDIA_ASSETS.intro.teamLead.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <p className="text-xs font-medium text-[#4B5B54]">
                    Field Crew &middot; Isolo, Lagos Dispatch
                  </p>
                  <p className="text-sm leading-relaxed text-[#111C18]">
                    Uniformed, equipped specialists arriving on-site for pre-clean walkthroughs,
                    heavy resets, and post-service verification.
                  </p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F513E] underline-offset-4 hover:underline"
                  >
                    <span>Verify our Lagos profile on Google Maps</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
