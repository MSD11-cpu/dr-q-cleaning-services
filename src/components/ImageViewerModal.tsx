import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GallerySlide } from '../data/media';
import { computeSlideProgress, wrapSlideIndex } from '../utils/gallery';

interface ImageViewerModalProps {
  slides: GallerySlide[];
  activeIndex: number | null;
  sectionLabel: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ImageViewerModal({
  slides,
  activeIndex,
  sectionLabel,
  onClose,
  onChangeIndex,
}: ImageViewerModalProps) {
  const isOpen = activeIndex !== null && slides.length > 0;
  const currentIdx = activeIndex !== null ? wrapSlideIndex(activeIndex, slides.length) : 0;
  const currentSlide = slides[currentIdx];

  const backdropRef = useRef<HTMLDivElement | null>(null);
  const imageFrameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex(wrapSlideIndex(currentIdx + 1, slides.length));
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex(wrapSlideIndex(currentIdx - 1, slides.length));
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIdx, slides.length, onClose, onChangeIndex]);

  useEffect(() => {
    if (!isOpen || !backdropRef.current) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: 'power2.out' }
        );
      });
    });
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !imageFrameRef.current) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          imageFrameRef.current,
          { opacity: 0.25, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.36, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      });
    });
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [isOpen, currentIdx]);

  if (!isOpen || !currentSlide) return null;

  const progressPct = computeSlideProgress(currentIdx, slides.length);

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${sectionLabel}: ${currentSlide.title}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#101827]/94 backdrop-blur-md p-4 sm:p-8"
    >
      {/* Top Viewer Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 border-b border-[#B9CBE8]/20 pb-4 text-[#F5F7FB]"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9CBE8]">
            {sectionLabel} &middot; {currentSlide.index} / 0{slides.length}
          </p>
          <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold">
            {currentSlide.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close expanded image viewer"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#B9CBE8]/35 bg-white/5 text-[#F5F7FB] transition-colors hover:bg-[#F5F7FB] hover:text-[#101827]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Centered Animated Expanding Photograph */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto my-4 flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center"
      >
        <div
          ref={imageFrameRef}
          key={currentSlide.id}
          className="relative flex max-h-[68vh] w-full items-center justify-center overflow-hidden"
        >
          <img
            src={currentSlide.src}
            alt={currentSlide.alt}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto max-w-full border border-[#B9CBE8]/25 object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]"
          />
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onChangeIndex(wrapSlideIndex(currentIdx - 1, slides.length))}
              aria-label="Previous image in viewer"
              className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#B9CBE8]/35 bg-[#101827]/75 backdrop-blur-xs text-[#F5F7FB] transition-colors hover:bg-[#173B78]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex(wrapSlideIndex(currentIdx + 1, slides.length))}
              aria-label="Next image in viewer"
              className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#B9CBE8]/35 bg-[#101827]/75 backdrop-blur-xs text-[#F5F7FB] transition-colors hover:bg-[#173B78]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Caption + Numbered Dots & Progress Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto w-full max-w-5xl border-t border-[#B9CBE8]/20 pt-4 text-[#F5F7FB]"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs sm:text-sm text-[#B9CBE8]">{currentSlide.caption}</p>

          {slides.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`View image ${slide.index}: ${slide.title}`}
                  className={`h-8 px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                    idx === currentIdx
                      ? 'bg-[#173B78] text-[#F5F7FB] border border-[#B9CBE8]/50'
                      : 'text-[#B9CBE8]/70 border border-[#B9CBE8]/20 hover:text-[#F5F7FB]'
                  }`}
                >
                  {slide.index}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-3 h-[2px] w-full bg-[#B9CBE8]/20 overflow-hidden">
          <div
            className="h-full bg-[#B9CBE8] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
