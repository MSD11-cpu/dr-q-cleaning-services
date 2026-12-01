import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, MoveHorizontal, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

gsap.registerPlugin(ScrollTrigger);

export function BeforeAfterSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const pairs = MEDIA_ASSETS.beforeAfter;
  const activePair = pairs[activeIndex] ?? pairs[0];

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.ba-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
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

  const selectPair = (index: number, scrollToStage = false) => {
    setActiveIndex(index);
    setSliderPos(50);
    if (scrollToStage && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="before-after"
      ref={sectionRef}
      className="bg-[#0A0A0C] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top Section Header */}
        <div className="ba-reveal flex flex-col gap-5 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#6694FF]">
              Before &amp; After Transformations
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.3rem)] font-bold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
              Real spaces restored by DR. Q.
            </h2>
          </div>
          <p className="max-w-lg text-sm sm:text-base leading-relaxed text-white/70">
            Unretouched photography from actual Lagos assignments. Drag the divider across each
            frame to compare intake condition against the completed DR. Q handover.
          </p>
        </div>

        {/* Main Interactive Comparison Stage */}
        <div
          ref={stageRef}
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          {/* Left Selector Column (4 verified transformations) */}
          <div className="ba-reveal lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-xs font-semibold tracking-wider uppercase text-white/60">
                Select Transformation ({pairs.length})
              </span>
              <span className="text-xs font-semibold text-[#6694FF] tabular-nums">
                0{activeIndex + 1} / 0{pairs.length}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {pairs.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectPair(idx)}
                    aria-pressed={isActive}
                    className={`group flex items-start gap-4 border p-4 text-left transition-colors ${
                      isActive
                        ? 'border-[#0049FC] bg-[#0049FC] text-white'
                        : 'border-white/15 bg-white/[0.03] text-white hover:border-white/40 hover:bg-white/[0.06]'
                    }`}
                  >
                    {/* Mini Paired Thumbnail */}
                    <div className="grid h-14 w-20 shrink-0 grid-cols-2 gap-px overflow-hidden border border-white/20 bg-black">
                      <img
                        src={item.beforeSrc}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-cover"
                      />
                      <img
                        src={item.afterSrc}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-wider ${
                            isActive ? 'text-white/90' : 'text-[#6694FF]'
                          }`}
                        >
                          {item.category}
                        </span>
                        <span className="text-xs font-semibold tabular-nums opacity-80">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-1 font-display text-base sm:text-lg font-bold leading-snug">
                        {item.title}
                      </p>
                      <p
                        className={`mt-1 text-xs leading-relaxed line-clamp-2 ${
                          isActive ? 'text-white/90' : 'text-white/65'
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Snap Comparison Presets */}
            <div className="flex items-center justify-between gap-3 border border-white/15 bg-white/[0.03] p-3">
              <span className="text-xs font-medium text-white/65">Quick View</span>
              <div className="flex items-center gap-1.5">
                {[
                  { label: 'Before', pos: 95 },
                  { label: '50 / 50', pos: 50 },
                  { label: 'After', pos: 5 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setSliderPos(preset.pos)}
                    className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      Math.abs(sliderPos - preset.pos) <= 4
                        ? 'bg-[#0049FC] text-white'
                        : 'border border-white/15 text-white/80 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Large Interactive Comparison Slider Canvas */}
          <div className="ba-reveal lg:col-span-7">
            <div
              data-testid="ba-interactive-stage"
              className="relative mx-auto w-full max-w-[660px] lg:max-w-none overflow-hidden border border-white/20 bg-black aspect-[4/4.6] select-none"
            >
              {/* Full AFTER Image Base */}
              <img
                src={activePair.afterSrc}
                alt={activePair.afterAlt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Clipped BEFORE Image Layer */}
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={activePair.beforeSrc}
                  alt={activePair.beforeAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Crisp BEFORE / AFTER Corner Badges */}
              <div className="pointer-events-none absolute top-4 left-4 border border-white/25 bg-[#0A0A0C]/90 px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-white">
                {activePair.beforeLabel}
              </div>
              <div className="pointer-events-none absolute top-4 right-4 bg-[#0049FC] px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-white shadow">
                {activePair.afterLabel}
              </div>

              {/* Vertical Divider Line + Royal Blue Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white shadow"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-white bg-[#0049FC] text-white shadow-xl">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>

              {/* Full-area Accessible Range Slider */}
              <label htmlFor="before-after-range" className="sr-only">
                Drag to compare before and after transformation for {activePair.title}
              </label>
              <input
                id="before-after-range"
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="ba-slider absolute inset-0 z-10 h-full w-full cursor-ew-resize"
              />
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-white/70">
              <span>{activePair.title}</span>
              <span className="tabular-nums text-[#6694FF]">
                {sliderPos}% Before &middot; {100 - sliderPos}% After
              </span>
            </div>
          </div>
        </div>

        {/* Side-by-Side Paired Transformations Grid (All Pairs Together) */}
        <div className="ba-reveal mt-16 border-t border-white/15 pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#6694FF]">
                Side-by-Side Comparison
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                All documented before &amp; after pairs.
              </h3>
            </div>
            <p className="text-xs text-white/60">
              Select any pair to load it into the interactive comparison slider above
            </p>
          </div>

          <div
            data-testid="ba-paired-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {pairs.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  className={`border transition-colors ${
                    isSelected
                      ? 'border-[#0049FC] bg-white/[0.04]'
                      : 'border-white/15 bg-white/[0.02]'
                  }`}
                >
                  {/* Side-by-Side Locked Pair */}
                  <div className="grid grid-cols-2 gap-px bg-white/15">
                    <div className="relative aspect-[4/4.6] overflow-hidden bg-black">
                      <img
                        src={item.beforeSrc}
                        alt={item.beforeAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                      <span className="absolute top-3 left-3 border border-white/25 bg-[#0A0A0C]/90 px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] uppercase text-white">
                        {item.beforeLabel}
                      </span>
                    </div>

                    <div className="relative aspect-[4/4.6] overflow-hidden bg-black">
                      <img
                        src={item.afterSrc}
                        alt={item.afterAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                      <span className="absolute top-3 right-3 bg-[#0049FC] px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] uppercase text-white">
                        {item.afterLabel}
                      </span>
                    </div>
                  </div>

                  {/* Caption + Load Interactive Slider Button */}
                  <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6694FF]">
                        0{idx + 1} &middot; {item.category}
                      </p>
                      <h4 className="mt-1 font-display text-lg font-bold text-white">
                        {item.title}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectPair(idx, true)}
                      className={`inline-flex h-10 items-center justify-center px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#0049FC] text-white'
                          : 'border border-white/25 text-white hover:border-[#0049FC] hover:bg-[#0049FC]'
                      }`}
                    >
                      {isSelected ? 'Active in Slider' : 'Inspect in Slider'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Prominent WhatsApp Enquiry CTA Beneath Transformations */}
        <div className="ba-reveal mt-12 flex flex-col gap-6 border border-white/15 bg-white/[0.04] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#6694FF]">
              Book Your Transformation
            </p>
            <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white">
              Need results like these for your Lagos property?
            </h3>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Send photos of your pool, kitchen, bathroom tiles, or post-construction site on
              WhatsApp for a direct assessment from our Isolo dispatch team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href={buildWhatsAppUrl(
                `Hello DR. Q Cleaning & Fumigation Services, I saw your ${activePair.title} transformation and would like to book a cleaning service.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 bg-[#0049FC] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0039CC] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book This Transformation on WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.telHref}
              className="inline-flex h-12 items-center gap-2 border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0A0A0C] tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
