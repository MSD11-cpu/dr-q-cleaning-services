import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { SERVICE_EXPERIENCE_COPY } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';
import { ServiceImageGrid } from './ServiceImageGrid';
import { ImageViewerModal } from './ImageViewerModal';

export function SofaExperience() {
  const slides = MEDIA_ASSETS.sofaGallery;
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);

  return (
    <section
      id="sofa-cleaning"
      className="relative scroll-mt-20 ambient-illumination-deeper border-t border-[#B9CBE8]/10 bg-[#0A1424] py-24 text-[#F4F7FC] sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 border-b border-[#B9CBE8]/15 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8FB7F5]">{SERVICE_EXPERIENCE_COPY.sofa.eyebrow}</p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-sheen [text-wrap:balance]">{SERVICE_EXPERIENCE_COPY.sofa.title}</h2>
            <p className="text-sm leading-relaxed text-[#A7B7CD] sm:text-base">{SERVICE_EXPERIENCE_COPY.sofa.description}</p>
          </div>
          <a
            href={buildWhatsAppUrl(`Hello DR. Q Cleaning & Fumigation Services, I would like to book ${SERVICE_EXPERIENCE_COPY.sofa.whatsappTopic}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 bg-[#8FB7F5] px-7 text-sm font-semibold text-[#07111F] shadow-[0_10px_35px_rgba(66,119,204,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#B7D0FA]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book Sofa Cleaning</span>
          </a>
        </div>

        <div className="mt-12">
          <ServiceImageGrid slides={slides} onOpenSlide={setViewerIdx} tone="soft" />
        </div>

        <ul className="mt-8 grid gap-3 border-t border-[#B9CBE8]/15 pt-6 text-xs text-[#D7E0EE] sm:grid-cols-3 sm:text-sm">
          {SERVICE_EXPERIENCE_COPY.sofa.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8FB7F5]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <ImageViewerModal
        slides={slides}
        activeIndex={viewerIdx}
        sectionLabel="Sofa & Upholstery Cleaning"
        onClose={() => setViewerIdx(null)}
        onChangeIndex={setViewerIdx}
      />
    </section>
  );
}
