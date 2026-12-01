import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, MessageCircle } from 'lucide-react';
import { SERVICES } from '../data/business';
import { buildWhatsAppUrl } from '../utils/booking';

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.service-row-anim', {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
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
      id="services"
      ref={sectionRef}
      className="border-b border-[#111C18]/10 bg-[#FBF9F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-[#111C18]/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F513E]">
              Core Capabilities
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-tight text-[#111C18] [text-wrap:balance]">
              Tailored cleaning &amp; fumigation disciplines.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5B54]">
            Select any discipline below to inspect scope details and send a direct WhatsApp enquiry
            for your property.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Numbered Interactive Service List */}
          <div className="lg:col-span-7 divide-y divide-[#111C18]/12 border-b border-[#111C18]/12">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeId;
              return (
                <div
                  key={service.id}
                  className={`service-row-anim transition-colors duration-200 ${
                    isSelected ? 'bg-[#F1EDE4]/70' : 'hover:bg-[#F1EDE4]/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-expanded={isSelected}
                    className="flex w-full items-start justify-between gap-4 px-4 py-6 text-left sm:px-6"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3 text-xs text-[#4B5B54]">
                        <span className="font-semibold text-[#0F513E] tabular-nums">
                          {service.index}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{service.category}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#111C18]">
                        {service.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center border text-sm transition-colors ${
                        isSelected
                          ? 'border-[#0B2B22] bg-[#0B2B22] text-[#FBF9F5]'
                          : 'border-[#111C18]/20 text-[#111C18]'
                      }`}
                    >
                      {isSelected ? '−' : '+'}
                    </span>
                  </button>

                  {isSelected && (
                    <div className="px-4 pb-7 sm:px-6">
                      <p className="text-sm sm:text-base leading-relaxed text-[#4B5B54]">
                        {service.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#111C18]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0F513E]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Mobile inline visual preview */}
                      <div className="mt-6 overflow-hidden bg-[#EFECE4] aspect-[4/3] lg:hidden">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="mt-6">
                        <a
                          href={buildWhatsAppUrl(
                            `Hello DR. Q Cleaning Services, I would like to enquire about ${service.whatsappTopic}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center gap-2 bg-[#0B2B22] px-5 text-xs font-semibold tracking-wide text-[#FBF9F5] transition-colors hover:bg-[#124033] whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Request {service.whatsappTopic}</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Desktop Sticky Visual Showcase */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div className="overflow-hidden border border-[#111C18]/10 bg-[#EFECE4]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              </div>
              <div className="border-t border-[#111C18]/10 bg-white px-6 py-5">
                <p className="text-xs font-medium text-[#0F513E]">
                  {activeService.index} &middot; {activeService.category}
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#111C18]">
                  {activeService.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
