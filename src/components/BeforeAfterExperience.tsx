import { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeftRight,
  Expand,
  MessageCircle,
} from 'lucide-react';
import { SERVICE_EXPERIENCE_COPY } from '../data/business';
import { MEDIA_ASSETS, type GallerySlide } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';
import {
  clampPercentage,
  computeSlideProgress,
  wrapSlideIndex,
} from '../utils/gallery';
import { ImageViewerModal } from './ImageViewerModal';

export function BeforeAfterExperience() {
  const cases = MEDIA_ASSETS.beforeAfterCases;
  const [activeIdx, setActiveIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(50);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeCase = cases[activeIdx];
  const progressPct = computeSlideProgress(activeIdx, cases.length);

  const afterSlides: GallerySlide[] = cases.map((item) => ({
    id: `${item.id}-after`,
    index: item.index,
    src: item.afterSrc,
    alt: item.afterAlt,
    title: `${item.title} (Restored)`,
    caption: item.caption,
  }));

  const updateSplitFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(clampPercentage(rawPct));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerEnd = () => {
    setIsScrubbing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPct((prev) => clampPercentage(prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPct((prev) => clampPercentage(prev + 5));
    }
  };

  const selectCase = (nextIdx: number) => {
    setActiveIdx(wrapSlideIndex(nextIdx, cases.length));
    setSplitPct(50);
  };

  return (
    <section
      id="before-after"
      className="scroll-mt-20 ambient-illumination-dark bg-[#0B1626] text-[#F4F7FC] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Top Editorial Heading */}
        <div className="flex flex-col gap-5 border-b border-[#B9CBE8]/20 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8FB7F5]">
              {SERVICE_EXPERIENCE_COPY.beforeAfter.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-sheen text-[clamp(2rem,3.8vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] [text-wrap:balance]">
              {SERVICE_EXPERIENCE_COPY.beforeAfter.title}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#A7B7CD]">
            {SERVICE_EXPERIENCE_COPY.beforeAfter.description}
          </p>
        </div>

        {/* Interactive Comparison Stage + Right Transformation Index */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Precision Draggable Before/After Comparison Stage */}
          <div className="lg:col-span-8 space-y-4">
            <div
              ref={stageRef}
              role="slider"
              tabIndex={0}
              aria-label={`Before and after comparison for ${activeCase.title}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={splitPct}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              className="relative aspect-[4/4.3] sm:aspect-[16/13] w-full overflow-hidden border border-[#B9CBE8]/30 bg-[#101827] select-none touch-none cursor-ew-resize"
            >
              {/* Underlying AFTER Finish */}
              <img
                src={activeCase.afterSrc}
                alt={activeCase.afterAlt}
                referrerPolicy="no-referrer"
                draggable={false}
                className="h-full w-full object-cover"
              />

              {/* Clipped BEFORE Overlay */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              >
                <img
                  src={activeCase.beforeSrc}
                  alt={activeCase.beforeAlt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Architectural Hairline Divider Beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-[#F5F7FB] shadow-[0_0_24px_rgba(185,203,232,0.85)]"
                style={{ left: `${splitPct}%`, transform: 'translateX(-50%)' }}
              >
                <div className="surface-glass-light absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full text-[#101827] shadow-lg">
                  <ChevronsLeftRight className="h-4 w-4 text-[#173B78]" />
                </div>
              </div>

              {/* Subtle Corner Labels */}
              <div className="pointer-events-none absolute top-4 left-4 surface-glass-dark px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F7FB]">
                Before
              </div>
              <div className="pointer-events-none absolute top-4 right-4 surface-glass-dark px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9CBE8]">
                After
              </div>

              {/* Expand Trigger */}
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setViewerIdx(activeIdx);
                }}
                aria-label={`Open full view for ${activeCase.title}`}
                className="surface-glass-dark absolute bottom-4 right-4 inline-flex h-10 items-center gap-2 px-3.5 text-xs font-medium text-[#F5F7FB] transition-colors hover:bg-[#173B78]"
              >
                <Expand className="h-3.5 w-3.5 text-[#B9CBE8]" aria-hidden="true" />
                <span>Inspect Result</span>
              </button>
            </div>

            {/* Bottom Comparison Quick-Scrub Presets & Split Readout */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#B9CBE8]/20 pt-4 text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSplitPct(100)}
                  className={`px-3 py-1.5 border transition-colors ${
                    splitPct >= 90
                      ? 'border-[#B9CBE8] bg-[#173B78] text-[#F5F7FB]'
                      : 'border-[#B9CBE8]/25 text-[#B9CBE8]/80 hover:text-[#F5F7FB]'
                  }`}
                >
                  Full Before
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPct(50)}
                  className={`px-3 py-1.5 border transition-colors ${
                    splitPct > 15 && splitPct < 85
                      ? 'border-[#B9CBE8] bg-[#173B78] text-[#F5F7FB]'
                      : 'border-[#B9CBE8]/25 text-[#B9CBE8]/80 hover:text-[#F5F7FB]'
                  }`}
                >
                  50 / 50 Split
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPct(0)}
                  className={`px-3 py-1.5 border transition-colors ${
                    splitPct <= 10
                      ? 'border-[#B9CBE8] bg-[#173B78] text-[#F5F7FB]'
                      : 'border-[#B9CBE8]/25 text-[#B9CBE8]/80 hover:text-[#F5F7FB]'
                  }`}
                >
                  Full After
                </button>
              </div>

              <span className="text-[#B9CBE8]/75 tabular-nums">
                Drag divider &middot; Reveal {100 - splitPct}% restored
              </span>
            </div>
          </div>

          {/* Right: Numbered Case Selector + Peeking Preview Strip */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B9CBE8] tabular-nums">
                  Case {activeCase.index} / 0{cases.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => selectCase(activeIdx - 1)}
                    aria-label="Previous transformation case"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#B9CBE8]/30 text-[#F5F7FB] transition-colors hover:bg-[#173B78]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectCase(activeIdx + 1)}
                    aria-label="Next transformation case"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#B9CBE8]/30 text-[#F5F7FB] transition-colors hover:bg-[#173B78]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Thin Progress Track */}
              <div className="h-[2px] w-full bg-[#B9CBE8]/20 overflow-hidden">
                <div
                  className="h-full bg-[#B9CBE8] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {/* Active Case Details */}
              <div className="pt-2">
                <p className="text-xs font-semibold text-[#B9CBE8]">{activeCase.category}</p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F5F7FB]">
                  {activeCase.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B9CBE8]/80">
                  {activeCase.caption}
                </p>
              </div>
            </div>

            {/* Interactive Case Switcher List */}
            <div className="divide-y divide-[#B9CBE8]/20 border-t border-b border-[#B9CBE8]/20">
              {cases.map((item, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectCase(idx)}
                    className={`flex w-full items-center gap-4 py-3.5 px-2 text-left transition-colors ${
                      isSelected ? 'bg-[#173B78]/45' : 'hover:bg-white/5'
                    }`}
                  >
                    <img
                      src={item.afterSrc}
                      alt=""
                      aria-hidden="true"
                      className="h-12 w-12 shrink-0 border border-[#B9CBE8]/30 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-[#B9CBE8] tabular-nums">
                        {item.index} &middot; {item.category}
                      </p>
                      <p className="truncate font-display text-sm font-semibold text-[#F5F7FB]">
                        {item.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div>
              <a
                href={buildWhatsAppUrl(
                  `Hello DR. Q Cleaning & Fumigation Services, I saw your ${activeCase.title} before & after work and would like to enquire.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2.5 bg-[#8FB7F5] px-6 text-sm font-semibold text-[#07111F] shadow-[0_10px_35px_rgba(66,119,204,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#B7D0FA] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book Property Transformation</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <ImageViewerModal
        slides={afterSlides}
        activeIndex={viewerIdx}
        sectionLabel="Before & After Restorations"
        onClose={() => setViewerIdx(null)}
        onChangeIndex={(nextIdx) => setViewerIdx(nextIdx)}
      />
    </section>
  );
}
