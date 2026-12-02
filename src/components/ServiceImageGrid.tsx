import { Expand } from 'lucide-react';
import type { GallerySlide } from '../data/media';

interface ServiceImageGridProps {
  slides: GallerySlide[];
  onOpenSlide: (index: number) => void;
  tone?: 'soft' | 'royal';
}

export function ServiceImageGrid({ slides, onOpenSlide, tone = 'soft' }: ServiceImageGridProps) {
  const borderClass = tone === 'royal' ? 'border-[#B9CBE8]/35' : 'border-[#B9CBE8]/20';
  const mutedClass = tone === 'royal' ? 'text-[#D7E0EE]/80' : 'text-[#A7B7CD]';

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {slides.map((slide, idx) => {
        const featured = idx === 0;
        return (
          <article
            key={slide.id}
            className={`group overflow-hidden border ${borderClass} bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-[#8FB7F5]/70 hover:bg-white/[0.06] ${
              featured ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => onOpenSlide(idx)}
              aria-label={`Expand photograph ${slide.index}: ${slide.title}`}
              className="relative block aspect-[4/3] w-full overflow-hidden text-left lg:aspect-[4/3.2]"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`h-full w-full object-cover ${slide.cropFocus ?? 'object-center'} transition duration-700 group-hover:scale-[1.04]`}
              />
              <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-white/30 bg-[#07111F]/70 text-white backdrop-blur-sm transition group-hover:bg-[#8FB7F5] group-hover:text-[#07111F]">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="absolute left-4 top-4 bg-[#07111F]/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F5F7FB] backdrop-blur-sm">
                {slide.index}
              </span>
            </button>
            <div className="flex min-h-[112px] flex-col justify-between p-4 sm:p-5">
              <div>
                <h3 className="font-display text-base font-semibold text-[#F5F7FB] sm:text-lg">{slide.title}</h3>
                <p className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${mutedClass}`}>{slide.caption}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
