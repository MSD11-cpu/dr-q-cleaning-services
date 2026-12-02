import { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { SERVICE_EXPERIENCE_COPY } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';
import { computeSlideProgress, wrapSlideIndex } from '../utils/gallery';
import { EditorialGalleryTrack } from './EditorialGalleryTrack';
import { ImageViewerModal } from './ImageViewerModal';

export function ResidentialExperience() {
  const slides = MEDIA_ASSETS.residentialGallery;
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);

  const progressPct = computeSlideProgress(activeIdx, slides.length);

  return (
    <section
      id="residential-cleaning"
      className="relative scroll-mt-20 ambient-illumination-deep border-t border-[#B9CBE8]/10 bg-[#07111F] text-[#F4F7FC] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Widescreen Editorial Top Row */}
        <div className="flex flex-col gap-6 border-b border-[#B9CBE8]/15 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8FB7F5]">
              {SERVICE_EXPERIENCE_COPY.residential.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-sheen text-[clamp(2rem,3.8vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] [text-wrap:balance]">
              {SERVICE_EXPERIENCE_COPY.residential.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#A7B7CD]">
              {SERVICE_EXPERIENCE_COPY.residential.description}
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              `Hello DR. Q Cleaning & Fumigation Services, I would like to book ${SERVICE_EXPERIENCE_COPY.residential.whatsappTopic}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2.5 bg-[#8FB7F5] px-7 text-sm font-semibold text-[#07111F] shadow-[0_10px_35px_rgba(66,119,204,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#B7D0FA] whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book Home Cleaning</span>
          </a>
        </div>

        {/* Full-Width Peeking Horizontal Gallery with Integrated Frosted Captions */}
        <div className="mt-12">
          <EditorialGalleryTrack
            slides={slides}
            activeIndex={activeIdx}
            onActiveIndexChange={setActiveIdx}
            onOpenSlide={(idx) => setViewerIdx(idx)}
            tone="light"
            overlayCaption={true}
            aspectClass="aspect-[4/3.8] sm:aspect-[4/3.2]"
          />
        </div>

        {/* Clean Bottom Architectural Rail: Numbered Index + Progress Track + Prev/Next */}
        <div className="mt-8 flex flex-col gap-4 border-t border-[#B9CBE8]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Show residential photograph ${slide.index}`}
                className={`h-9 px-3 text-xs font-semibold tabular-nums transition-colors ${
                  idx === activeIdx
                    ? 'bg-[#8FB7F5] text-[#07111F]'
                    : 'border border-[#B9CBE8]/25 bg-white/[0.04] text-[#C3D1E4] hover:border-[#8FB7F5]/60 hover:text-[#F4F7FC]'
                }`}
              >
                {slide.index}
              </button>
            ))}
          </div>

          <div className="hidden sm:block flex-1 max-w-md mx-6">
            <div className="h-[2px] w-full bg-[#B9CBE8]/15 overflow-hidden">
              <div
                className="h-full bg-[#8FB7F5] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-xs font-medium text-[#8CA0BC] tabular-nums">
              {slides[activeIdx].index} / 0{slides.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIdx(wrapSlideIndex(activeIdx - 1, slides.length))}
                aria-label="Previous residential photograph"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#B9CBE8]/25 bg-white/[0.04] text-[#D7E0EE] transition-colors hover:border-[#8FB7F5] hover:bg-[#173B78]/40 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx(wrapSlideIndex(activeIdx + 1, slides.length))}
                aria-label="Next residential photograph"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#B9CBE8]/25 bg-white/[0.04] text-[#D7E0EE] transition-colors hover:border-[#8FB7F5] hover:bg-[#173B78]/40 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ImageViewerModal
        slides={slides}
        activeIndex={viewerIdx}
        sectionLabel="Residential Cleaning"
        onClose={() => setViewerIdx(null)}
        onChangeIndex={(nextIdx) => {
          setViewerIdx(nextIdx);
          setActiveIdx(nextIdx);
        }}
      />
    </section>
  );
}
