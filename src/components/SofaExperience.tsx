import { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { SERVICE_EXPERIENCE_COPY } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';
import { computeSlideProgress, wrapSlideIndex } from '../utils/gallery';
import { EditorialGalleryTrack } from './EditorialGalleryTrack';
import { ImageViewerModal } from './ImageViewerModal';

export function SofaExperience() {
  const slides = MEDIA_ASSETS.sofaGallery;
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);

  const progressPct = computeSlideProgress(activeIdx, slides.length);

  return (
    <section
      id="sofa-cleaning"
      className="relative scroll-mt-20 ambient-illumination-deeper border-t border-[#B9CBE8]/10 bg-[#0A1424] text-[#F4F7FC] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8FB7F5]">
                {SERVICE_EXPERIENCE_COPY.sofa.eyebrow}
              </p>
              <h2 className="font-display text-sheen text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.025em] [text-wrap:balance]">
                {SERVICE_EXPERIENCE_COPY.sofa.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#A7B7CD]">
                {SERVICE_EXPERIENCE_COPY.sofa.description}
              </p>

              <ul className="space-y-2.5 border-t border-[#B9CBE8]/15 pt-5">
                {SERVICE_EXPERIENCE_COPY.sofa.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-xs sm:text-sm text-[#D7E0EE]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8FB7F5]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Numbered Gallery Controls + Progress */}
            <div className="space-y-4 border-t border-[#B9CBE8]/15 pt-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Show sofa photograph ${slide.index}`}
                      className={`h-8 px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                        idx === activeIdx
                          ? 'bg-[#8FB7F5] text-[#07111F]'
                          : 'border border-[#B9CBE8]/25 bg-white/[0.04] text-[#C3D1E4] hover:border-[#8FB7F5]/60 hover:text-[#F4F7FC]'
                      }`}
                    >
                      {slide.index}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveIdx(wrapSlideIndex(activeIdx - 1, slides.length))}
                    aria-label="Previous sofa photograph"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#B9CBE8]/25 bg-white/[0.04] text-[#D7E0EE] transition-colors hover:border-[#8FB7F5] hover:bg-[#173B78]/40 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(wrapSlideIndex(activeIdx + 1, slides.length))}
                    aria-label="Next sofa photograph"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#B9CBE8]/25 bg-white/[0.04] text-[#D7E0EE] transition-colors hover:border-[#8FB7F5] hover:bg-[#173B78]/40 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="h-[2px] w-full bg-[#B9CBE8]/15 overflow-hidden">
                <div
                  className="h-full bg-[#8FB7F5] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hello DR. Q Cleaning & Fumigation Services, I would like to book ${SERVICE_EXPERIENCE_COPY.sofa.whatsappTopic}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2.5 bg-[#8FB7F5] px-7 text-sm font-semibold text-[#07111F] shadow-[0_10px_35px_rgba(66,119,204,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#B7D0FA] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book Sofa Cleaning</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Peeking Horizontal Gallery Track */}
          <div className="lg:col-span-8">
            <EditorialGalleryTrack
              slides={slides}
              activeIndex={activeIdx}
              onActiveIndexChange={setActiveIdx}
              onOpenSlide={(idx) => setViewerIdx(idx)}
              tone="soft"
              overlayCaption={false}
              aspectClass="aspect-[4/4.3]"
            />
          </div>
        </div>
      </div>

      <ImageViewerModal
        slides={slides}
        activeIndex={viewerIdx}
        sectionLabel="Sofa & Upholstery Cleaning"
        onClose={() => setViewerIdx(null)}
        onChangeIndex={(nextIdx) => {
          setViewerIdx(nextIdx);
          setActiveIdx(nextIdx);
        }}
      />
    </section>
  );
}
