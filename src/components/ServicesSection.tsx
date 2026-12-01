import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, MessageCircle, Plus, Minus } from 'lucide-react';
import { ADDITIONAL_SERVICES, PRIMARY_SERVICES, type ServiceItem } from '../data/business';
import { buildWhatsAppUrl } from '../utils/booking';

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const [activePrimaryId, setActivePrimaryId] = useState<string>(PRIMARY_SERVICES[0].id);
  const [expandedAdditionalId, setExpandedAdditionalId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeService: ServiceItem =
    PRIMARY_SERVICES.find((s) => s.id === activePrimaryId) ?? PRIMARY_SERVICES[0];

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.svc-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.75,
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
      id="services"
      ref={sectionRef}
      className="border-b border-[#0A0A0C]/10 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-[#0A0A0C]/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0049FC]">
              Services
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#0A0A0C] [text-wrap:balance]">
              Core cleaning &amp; fumigation disciplines.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4E5664]">
            Select any discipline to expand verified scope details, inspect real photography, and
            send a direct WhatsApp enquiry.
          </p>
        </div>

        {/* Interactive 4-Service Primary Split */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Desktop Left Sticky Visual Panel */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div className="overflow-hidden border border-[#0A0A0C]/12 bg-[#F4F6FA]">
              <div className="aspect-[4/4.8] w-full overflow-hidden">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              </div>
              <div className="border-t border-[#0A0A0C]/10 bg-[#0A0A0C] px-6 py-5 text-white">
                <p className="text-xs font-semibold text-[#6694FF] tabular-nums">
                  {activeService.index} &middot; {activeService.subtitle}
                </p>
                <p className="mt-1 font-display text-xl font-bold">{activeService.title}</p>
              </div>
            </div>
          </div>

          {/* Right Expandable 4-Item Service Accordion */}
          <div className="lg:col-span-7 divide-y divide-[#0A0A0C]/12 border-t border-b border-[#0A0A0C]/12">
            {PRIMARY_SERVICES.map((service) => {
              const isOpen = service.id === activePrimaryId;
              return (
                <div
                  key={service.id}
                  className={`svc-reveal transition-colors duration-200 ${
                    isOpen ? 'bg-[#F4F6FA]' : 'hover:bg-[#F4F6FA]/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActivePrimaryId(service.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 px-4 py-6 text-left sm:px-6"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3 text-xs text-[#4E5664]">
                        <span className="font-bold text-[#0049FC] tabular-nums">
                          {service.index}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{service.subtitle}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#0A0A0C]">
                        {service.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? 'border-[#0049FC] bg-[#0049FC] text-white'
                          : 'border-[#0A0A0C]/20 text-[#0A0A0C]'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-7 sm:px-6">
                      <p className="text-sm sm:text-base leading-relaxed text-[#4E5664]">
                        {service.description}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {service.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-sm text-[#0A0A0C]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0049FC]"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Mobile Inline Visual */}
                      <div className="mt-6 overflow-hidden bg-[#0A0A0C] aspect-[4/3] lg:hidden">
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
                            `Hello DR. Q Cleaning & Fumigation Services, I would like to enquire about ${service.whatsappTopic}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center gap-2 bg-[#0049FC] px-5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#0039CC] whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Enquire About {service.title}</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional Confirmed Services (05–07) */}
        <div className="mt-16 border-t border-[#0A0A0C]/12 pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0049FC]">
                Specialized Capabilities
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0C]">
                Post-construction, window detailing &amp; targeted fumigation.
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ADDITIONAL_SERVICES.map((svc) => {
              const isExpanded = expandedAdditionalId === svc.id;
              return (
                <div
                  key={svc.id}
                  className="svc-reveal flex flex-col justify-between border border-[#0A0A0C]/12 bg-[#F4F6FA]"
                >
                  <div>
                    <div className="aspect-[16/11] w-full overflow-hidden bg-[#0A0A0C]">
                      <img
                        src={svc.image}
                        alt={svc.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_22%] transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-semibold text-[#0049FC] tabular-nums">
                        {svc.index} &middot; {svc.subtitle}
                      </p>
                      <h4 className="mt-2 font-display text-xl font-bold text-[#0A0A0C]">
                        {svc.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4E5664]">
                        {svc.description}
                      </p>

                      {isExpanded && (
                        <ul className="mt-4 space-y-2 border-t border-[#0A0A0C]/10 pt-4">
                          {svc.details.map((d) => (
                            <li key={d} className="flex items-start gap-2 text-xs text-[#0A0A0C]">
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0049FC]"
                                aria-hidden="true"
                              />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[#0A0A0C]/10 px-6 py-4 bg-white">
                    <button
                      type="button"
                      onClick={() => setExpandedAdditionalId(isExpanded ? null : svc.id)}
                      aria-expanded={isExpanded}
                      className="text-xs font-semibold text-[#0A0A0C] hover:text-[#0049FC] transition-colors whitespace-nowrap shrink-0"
                    >
                      {isExpanded ? 'Hide Scope' : 'View Scope'}
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        `Hello DR. Q Cleaning & Fumigation Services, I would like to enquire about ${svc.whatsappTopic}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0049FC] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Book on WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
