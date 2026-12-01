import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle } from 'lucide-react';
import { WHY_CHOOSE_PILLARS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/booking';

gsap.registerPlugin(ScrollTrigger);

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.pillar-card', {
          y: 24,
          opacity: 0,
          duration: 0.75,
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
      id="why-us"
      ref={sectionRef}
      className="bg-[#0B2B22] py-20 text-[#FBF9F5] sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B5945B]">
                Why Choose DR. Q
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-tight text-[#FBF9F5] [text-wrap:balance]">
                Methodical standards built for discerning homes and workplaces.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#D8D3C6]">
                We never rush a handover or rely on superficial surface wipes. Every crew brings
                commercial-grade extraction, protective gear, and accountable inspection from start
                to finish.
              </p>
            </div>

            <div>
              <a
                href={buildWhatsAppUrl(
                  'Hello DR. Q Cleaning Services, I would like to schedule an inspection or cleaning quote.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 bg-[#FBF9F5] px-6 text-sm font-semibold text-[#0B2B22] transition-colors hover:bg-[#EFECE4] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Speak With Our Team</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-px bg-[#FBF9F5]/15 border border-[#FBF9F5]/15 sm:grid-cols-2">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="pillar-card flex flex-col justify-between bg-[#0B2B22] p-7 sm:p-8"
              >
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#B5945B] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#FBF9F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D8D3C6]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
