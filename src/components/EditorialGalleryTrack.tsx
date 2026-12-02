import { useEffect, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import type { GallerySlide } from '../data/media';

export type GallerySurfaceTone = 'light' | 'soft' | 'royal';

interface EditorialGalleryTrackProps {
  slides: GallerySlide[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onOpenSlide: (index: number) => void;
  aspectClass?: string;
  tone?: GallerySurfaceTone;
  overlayCaption?: boolean;
}

export function EditorialGalleryTrack({
  slides,
  activeIndex,
  onActiveIndexChange,
  onOpenSlide,
  aspectClass = 'aspect-[4/4.35]',
  tone = 'soft',
  overlayCaption = false,
}: EditorialGalleryTrackProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragState = useRef<{
    isDown: boolean;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  }>({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const [dragging, setDragging] = useState(false);
  const programmaticScrollRef = useRef(false);

  // Scroll smoothly when activeIndex is changed via Prev/Next/Numbered buttons
  useEffect(() => {
    const container = trackRef.current;
    const target = itemRefs.current[activeIndex];
    if (!container || !target) return;

    const targetLeft =
      target.getBoundingClientRect().left -
      container.getBoundingClientRect().left +
      container.scrollLeft;

    if (Math.abs(container.scrollLeft - targetLeft) < 4) return;

    programmaticScrollRef.current = true;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });

    const timeout = window.setTimeout(() => {
      programmaticScrollRef.current = false;
    }, 480);
    return () => window.clearTimeout(timeout);
  }, [activeIndex]);

  const handleScroll = () => {
    if (programmaticScrollRef.current) return;
    const container = trackRef.current;
    if (!container) return;

    const containerLeft = container.getBoundingClientRect().left;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dist = Math.abs(el.getBoundingClientRect().left - containerLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      onActiveIndexChange(closestIdx);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return; // Use crisp native touch swipe on mobile
    const container = trackRef.current;
    if (!container) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX,
      scrollLeft: container.scrollLeft,
      moved: false,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown) return;
    const container = trackRef.current;
    if (!container) return;
    const dx = e.pageX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.moved = true;
    }
    container.scrollLeft = dragState.current.scrollLeft - dx * 1.1;
  };

  const handlePointerEnd = () => {
    dragState.current.isDown = false;
    setDragging(false);
    window.setTimeout(() => {
      dragState.current.moved = false;
    }, 60);
  };

  const borderStyle =
    tone === 'royal' ? 'border-[#B9CBE8]/35' : 'border-[#B9CBE8]/65';
  const titleText =
    tone === 'royal' ? 'text-[#F5F7FB]' : 'text-[#101827]';
  const subText =
    tone === 'royal' ? 'text-[#B9CBE8]/80' : 'text-[#4A5568]';

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
        className={`relative no-scrollbar flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory select-none pr-[12%] sm:pr-[16%] ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        aria-roledescription="carousel"
      >
        {slides.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <div
              key={slide.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`snap-start shrink-0 origin-left w-[83%] sm:w-[72%] lg:w-[75%] px-0.5 transition-all duration-500 ${
                isCurrent ? 'opacity-100 scale-100' : 'opacity-65 scale-[0.98]'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  if (dragState.current.moved) return;
                  onOpenSlide(idx);
                }}
                aria-label={`Expand photograph ${slide.index}: ${slide.title}`}
                className={`group relative block w-full overflow-hidden border ${borderStyle} bg-[#101827]/5 text-left`}
              >
                <div className={`${aspectClass} w-full overflow-hidden`}>
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    loading="lazy"
                    className={`h-full w-full object-cover ${
                      slide.cropFocus ?? 'object-center'
                    } transition-transform duration-700 group-hover:scale-[1.02]`}
                  />
                </div>

                {/* Expand Hint Pill (minimal corner icon) */}
                <span
                  aria-hidden="true"
                  className={`absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center border transition-all duration-200 ${
                    tone === 'royal'
                      ? 'border-[#B9CBE8]/40 bg-[#101827]/70 text-[#F5F7FB] group-hover:bg-[#F5F7FB] group-hover:text-[#101827]'
                      : 'border-[#B9CBE8]/70 bg-[#F5F7FB]/85 text-[#101827] group-hover:bg-[#173B78] group-hover:text-[#F5F7FB]'
                  } backdrop-blur-xs`}
                >
                  <Expand className="h-4 w-4" />
                </span>

                {/* Optional Glass Overlay Caption inside Active Frame */}
                {overlayCaption && isCurrent && (
                  <div className="surface-glass-light absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-md px-5 py-3.5 transition-opacity duration-300">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#173B78] tabular-nums">
                      {slide.index} &middot; {slide.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#101827]">{slide.caption}</p>
                  </div>
                )}
              </button>

              {/* Standard Editorial Caption Below Image when overlayCaption is false */}
              {!overlayCaption && (
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#B9CBE8]/45 pt-3">
                  <div>
                    <p className={`font-display text-base sm:text-lg font-semibold ${titleText}`}>
                      {slide.title}
                    </p>
                    <p className={`mt-0.5 text-xs sm:text-sm ${subText}`}>{slide.caption}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold tabular-nums shrink-0 ${
                      tone === 'royal' ? 'text-[#B9CBE8]' : 'text-[#173B78]'
                    }`}
                  >
                    {slide.index}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
