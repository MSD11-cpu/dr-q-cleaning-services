import { useState } from 'react';
import { Expand, MessageCircle } from 'lucide-react';
import { SERVICE_EXPERIENCE_COPY } from '../data/business';
import { MEDIA_ASSETS, type GallerySlide } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';
import { ImageViewerModal } from './ImageViewerModal';

export function BeforeAfterExperience() {
  const cases = MEDIA_ASSETS.beforeAfterCases;
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);

  const afterSlides: GallerySlide[] = cases.map((item) => ({
    id: `${item.id}-after`,
    index: item.index,
    src: item.afterSrc,
    alt: item.afterAlt,
    title: `${item.title} (Restored)`,
    caption: item.caption,
  }));

  return (
    <section id="before-after" className="scroll-mt-20 ambient-illumination-dark bg-[#0B1626] py-24 text-[#F4F7FC] sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-[#B9CBE8]/20 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8FB7F5]">{SERVICE_EXPERIENCE_COPY.beforeAfter.eyebrow}</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-sheen [text-wrap:balance]">{SERVICE_EXPERIENCE_COPY.beforeAfter.title}</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A7B7CD] sm:text-base">{SERVICE_EXPERIENCE_COPY.beforeAfter.description}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {cases.map((item, idx) => (
            <article key={item.id} className="overflow-hidden border border-[#B9CBE8]/20 bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-[#8FB7F5]/70">
              <div className="grid grid-cols-2">
                <button type="button" onClick={() => setViewerIdx(idx)} className="group relative aspect-[4/3] overflow-hidden border-r border-[#B9CBE8]/20" aria-label={`View before image for ${item.title}`}>
                  <img src={item.beforeSrc} alt={item.beforeAlt} referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute bottom-3 left-3 bg-[#07111F]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white">Before</span>
                </button>
                <button type="button" onClick={() => setViewerIdx(idx)} className="group relative aspect-[4/3] overflow-hidden" aria-label={`View after image for ${item.title}`}>
                  <img src={item.afterSrc} alt={item.afterAlt} referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute bottom-3 right-3 bg-[#173B78]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white">After</span>
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center border border-white/30 bg-[#07111F]/70 text-white opacity-0 transition group-hover:opacity-100"><Expand className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </button>
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8FB7F5]">{item.index} · {item.category}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F7FB]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B7CD]">{item.caption}</p>
                <a
                  href={buildWhatsAppUrl(`Hello DR. Q Cleaning & Fumigation Services, I saw your ${item.title} before & after work and would like to enquire about a similar service.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 bg-[#8FB7F5] px-4 text-xs font-semibold text-[#07111F] transition hover:bg-[#B7D0FA]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book Similar Service</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ImageViewerModal
        slides={afterSlides}
        activeIndex={viewerIdx}
        sectionLabel="Before & After Restorations"
        onClose={() => setViewerIdx(null)}
        onChangeIndex={setViewerIdx}
      />
    </section>
  );
}
