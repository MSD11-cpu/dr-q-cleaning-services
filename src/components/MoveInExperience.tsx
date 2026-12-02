import { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { SERVICE_EXPERIENCE_COPY } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';
import { computeSlideProgress, wrapSlideIndex } from '../utils/gallery';
import { EditorialGalleryTrack } from './EditorialGalleryTrack';
import { ImageViewerModal } from './ImageViewerModal';

export function MoveInExperience() {
  const slides = MEDIA_ASSETS.moveInGallery;
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);

  const progressPct = computeSlideProgress(activeIdx, slides.length);

  return (
    <section
      id="move-in-cleaning"
      className="scroll-mt-20 bg-[#173B78] text-[#F5F7FB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Peeking Horizontal Gallery Track (Reversed Asymmetric Orientation) */}
          <div className="lg:col-span-8 order-2 lg:order-1">
            <EditorialGalleryTrack
              slides={slides}
              activeIndex={activeIdx}
              onActiveIndexChange={setActiveIdx}
              onOpenSlide={(idx) => setViewerIdx(idx)}
              tone="royal"
              overlayCaption={false}
              aspectClass="aspect-[4/4.3]"
            />
          </div>

          {/* Right Elevated Editorial Column */}
          <div className="lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-28 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B9CBE8]">
                {SERVICE_EXPERIENCE_COPY.moveIn.eyebrow}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F5F7FB] [text-wrap:balance]">
                {SERVICE_EXPERIENCE_COPY.moveIn.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#B9CBE8]/85">
                {SERVICE_EXPERIENCE_COPY.moveIn.description}
              </p>

              <ul className="space-y-2.5 border-t border-[#B9CBE8]/25 pt-5">
                {SERVICE_EXPERIENCE_COPY.moveIn.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-xs sm:text-sm text-[#F5F7FB]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B9CBE8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Silver-Blue Controls & Soft White Booking CTA */}
            <div className="space-y-4 border-t border-[#B9CBE8]/25 pt-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Show move-in photograph ${slide.index}`}
                      className={`h-8 px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                        idx === activeIdx
                          ? 'bg-[#F5F7FB] text-[#173B78]'
                          : 'border border-[#B9CBE8]/35 text-[#F5F7FB]/80 hover:border-[#F5F7FB]'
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
                    aria-label="Previous move-in photograph"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#B9CBE8]/35 text-[#F5F7FB] transition-colors hover:bg-[#F5F7FB] hover:text-[#173B78]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(wrapSlideIndex(activeIdx + 1, slides.length))}
                    aria-label="Next move-in photograph"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#B9CBE8]/35 text-[#F5F7FB] transition-colors hover:bg-[#F5F7FB] hover:text-[#173B78]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="h-[2px] w-full bg-[#B9CBE8]/25 overflow-hidden">
                <div
                  className="h-full bg-[#B9CBE8] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hello DR. Q Cleaning & Fumigation Services, I would like to book ${SERVICE_EXPERIENCE_COPY.moveIn.whatsappTopic}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2.5 bg-[#F5F7FB] px-7 text-sm font-semibold text-[#173B78] transition-colors hover:bg-[#B9CBE8] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book Move-In Cleaning</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImageViewerModal
        slides={slides}
        activeIndex={viewerIdx}
        sectionLabel="Move-In Cleaning"
        onClose={() => setViewerIdx(null)}
        onChangeIndex={(nextIdx) => {
          setViewerIdx(nextIdx);
          setActiveIdx(nextIdx);
        }}
      />
    </section>
  );
}
