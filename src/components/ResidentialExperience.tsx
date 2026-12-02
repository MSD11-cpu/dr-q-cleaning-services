import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { SERVICE_EXPERIENCE_COPY } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';
import { ServiceImageGrid } from './ServiceImageGrid';
import { ImageViewerModal } from './ImageViewerModal';

export function ResidentialExperience() {
  const slides = MEDIA_ASSETS.residentialGallery;
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);

  return (
    <section
      id="residential-cleaning"
      className="relative scroll-mt-20 ambient-illumination-deep border-t border-[#B9CBE8]/10 bg-[#07111F] py-24 text-[#F4F7FC] sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 border-b border-[#B9CBE8]/15 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8FB7F5]">{SERVICE_EXPERIENCE_COPY.residential.eyebrow}</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-sheen [text-wrap:balance]">{SERVICE_EXPERIENCE_COPY.residential.title}</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A7B7CD] sm:text-base">{SERVICE_EXPERIENCE_COPY.residential.description}</p>
          </div>
          <a
            href={buildWhatsAppUrl(`Hello DR. Q Cleaning & Fumigation Services, I would like to book ${SERVICE_EXPERIENCE_COPY.residential.whatsappTopic}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 bg-[#8FB7F5] px-7 text-sm font-semibold text-[#07111F] shadow-[0_10px_35px_rgba(66,119,204,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#B7D0FA]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book Home Cleaning</span>
          </a>
        </div>

        <div className="mt-12">
          <ServiceImageGrid slides={slides} onOpenSlide={setViewerIdx} tone="soft" />
        </div>
      </div>

      <ImageViewerModal
        slides={slides}
        activeIndex={viewerIdx}
        sectionLabel="Residential Cleaning"
        onClose={() => setViewerIdx(null)}
        onChangeIndex={setViewerIdx}
      />
    </section>
  );
}
