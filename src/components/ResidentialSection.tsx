import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

gsap.registerPlugin(ScrollTrigger);

interface ResidentialPhotoItem {
  id: string;
  src: string;
  alt: string;
  areaLabel: string;
  caption: string;
  cropFocus: string;
}

export function ResidentialSection() {
  const { featured, supporting } = MEDIA_ASSETS.residentialSection;
  const allPhotos: readonly ResidentialPhotoItem[] = [featured, ...supporting];
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeLightboxIndex =
    lightboxId !== null ? allPhotos.findIndex((p) => p.id === lightboxId) : -1;
  const activeLightboxPhoto =
    activeLightboxIndex >= 0 ? allPhotos[activeLightboxIndex] : null;

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.res-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  useEffect(() => {
    if (!activeLightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (activeLightboxIndex + 1) % allPhotos.length;
        setLightboxId(allPhotos[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (activeLightboxIndex - 1 + allPhotos.length) % allPhotos.length;
        setLightboxId(allPhotos[prevIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLightboxPhoto, activeLightboxIndex, allPhotos]);

  const primaryLeft = supporting[0];
  const leftPair = supporting.slice(1, 3);
  const primaryRight = supporting[3];
  const rightPair = supporting.slice(4, 6);
  const extraPhotos = supporting.slice(6);

  const renderEditorialPlate = (
    item: ResidentialPhotoItem,
    indexNumber: number,
    aspectClass: string
  ) => {
    const formattedIndex = String(indexNumber).padStart(2, '0');
    return (
      <article key={item.id} className="res-reveal group flex flex-col">
        <button
          type="button"
          onClick={() => setLightboxId(item.id)}
          aria-label={`Inspect home cleaning photo: ${item.areaLabel}`}
          className={`relative w-full overflow-hidden bg-[#F4F6FA] ${aspectClass}`}
        >
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover ${item.cropFocus} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
          />
          <span
            aria-hidden="true"
            className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center bg-[#0A0A0C]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>

        <div className="mt-3.5 border-t border-[#0A0A0C]/15 pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-base font-bold tracking-tight text-[#0A0A0C]">
              {item.areaLabel}
            </h3>
            <span className="shrink-0 text-xs font-semibold text-[#0049FC] tabular-nums">
              {formattedIndex}
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4E5664]">
            {item.caption}
          </p>
        </div>
      </article>
    );
  };

  return (
    <section
      id="residential"
      ref={sectionRef}
      className="border-b border-[#0A0A0C]/10 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Band 1: Inverted Editorial Hero Split (Large Residence Photo Left + Bold Royal Blue Block Right) */}
        <div className="res-reveal grid grid-cols-1 overflow-hidden border border-[#0A0A0C]/15 lg:grid-cols-12">
          {/* Large Main Residential Photograph */}
          <div className="lg:col-span-7 flex flex-col bg-[#F4F6FA]">
            <button
              type="button"
              onClick={() => setLightboxId(featured.id)}
              aria-label={`Inspect featured home photo: ${featured.areaLabel}`}
              className="group relative block aspect-[4/3.1] w-full overflow-hidden bg-[#F4F6FA] text-left lg:aspect-auto lg:min-h-[540px] lg:flex-1"
            >
              <img
                src={featured.src}
                alt={featured.alt}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover ${featured.cropFocus} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
              />
              <div className="hidden sm:block sm:absolute sm:bottom-6 sm:left-6 sm:max-w-md bg-white/95 px-4 py-3 border border-[#0A0A0C]/12">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0049FC]">
                  {featured.areaLabel}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#0A0A0C]">
                  {featured.caption}
                </p>
              </div>
            </button>
            <div className="border-t border-[#0A0A0C]/10 bg-white px-5 py-3.5 sm:hidden">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0049FC]">
                {featured.areaLabel}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#0A0A0C]">{featured.caption}</p>
            </div>
          </div>

          {/* Royal Blue Manifesto Panel */}
          <div className="flex flex-col justify-between gap-8 bg-[#0049FC] p-7 text-white sm:p-10 lg:col-span-5 lg:p-11">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
                  Residential Cleaning &middot; Lagos Homes
                </p>
                <h2 className="mt-3 font-display text-[clamp(2.2rem,3.9vw,3.45rem)] font-bold leading-[1.03] tracking-tight text-white [text-wrap:balance]">
                  A Cleaner Home. A Better Feeling.
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-white/90">
                Systematic residential care for apartments, duplexes, and family residences across
                Lagos. Our uniformed crew details living rooms, bedrooms, kitchens, bathrooms, marble
                floors, interior windows, and soft furnishings to a calm, spotless standard.
              </p>

              <div className="divide-y divide-white/20 border-t border-b border-white/20 text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-medium text-white">Living Rooms, Lounges &amp; Glazing</span>
                  <span className="text-xs font-semibold text-white/80 tabular-nums">01</span>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-medium text-white">Kitchens, Bathrooms &amp; Tile Care</span>
                  <span className="text-xs font-semibold text-white/80 tabular-nums">02</span>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-medium text-white">Bedrooms, Rugs &amp; Bed Frames</span>
                  <span className="text-xs font-semibold text-white/80 tabular-nums">03</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello DR. Q Cleaning & Fumigation Services, I would like to book Home / Residential Cleaning.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 shrink-0 items-center gap-2.5 bg-[#0A0A0C] px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0A0A0C] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book Home Cleaning</span>
              </a>

              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex h-12 shrink-0 items-center gap-2 border border-white/60 px-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0A0A0C] tabular-nums whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Band 2: Staggered Swiss Editorial Magazine Spread of Supporting Home Areas */}
        <div className="mt-14 sm:mt-16">
          <div className="res-reveal flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0C]/10 pb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0C]">
              Every Corner of the Home &middot; Real Lagos Assignments
            </p>
            <p className="text-xs text-[#4E5664]">
              Click any room photograph to inspect in full frame
            </p>
          </div>

          <div
            data-testid="residential-magazine-grid"
            className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left Staggered Editorial Column (7 cols) */}
            <div className="space-y-8 lg:col-span-7">
              {primaryLeft && renderEditorialPlate(primaryLeft, 1, 'aspect-[16/10]')}

              {leftPair.length > 0 && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                  {leftPair[0] && (
                    <div className="sm:col-span-7">
                      {renderEditorialPlate(leftPair[0], 2, 'aspect-[4/3.6]')}
                    </div>
                  )}
                  {leftPair[1] && (
                    <div className="sm:col-span-5">
                      {renderEditorialPlate(leftPair[1], 3, 'aspect-[4/4.3]')}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Offset Editorial Column (5 cols, shifted down on desktop for magazine rhythm) */}
            <div className="space-y-8 lg:col-span-5 lg:pt-12">
              {primaryRight && renderEditorialPlate(primaryRight, 4, 'aspect-[4/4.2]')}

              {rightPair.length > 0 && (
                <div className="grid grid-cols-2 gap-5">
                  {rightPair.map((item, idx) =>
                    renderEditorialPlate(item, 5 + idx, 'aspect-[4/4.6]')
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Automatic Clean Row if Additional Residential Photos Are Appended Later */}
          {extraPhotos.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#0A0A0C]/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {extraPhotos.map((item, idx) =>
                renderEditorialPlate(item, 7 + idx, 'aspect-[4/3.5]')
              )}
            </div>
          )}
        </div>
      </div>

      {/* Full-Frame Photo Inspection Lightbox */}
      {activeLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.areaLabel}
          onClick={() => setLightboxId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/92 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col border border-white/15 bg-[#0A0A0C]"
          >
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7AA3FF]">
                  {activeLightboxPhoto.areaLabel}
                </p>
                <p className="text-xs text-white/70 tabular-nums">
                  {String(activeLightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(allPhotos.length).padStart(2, '0')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Close full photo inspection"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:bg-white hover:text-[#0A0A0C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black p-3 sm:p-5">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 px-5 py-3.5 text-white">
              <p className="text-xs sm:text-sm text-white/90">{activeLightboxPhoto.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (activeLightboxIndex - 1 + allPhotos.length) % allPhotos.length;
                    setLightboxId(allPhotos[prevIdx].id);
                  }}
                  aria-label="Previous home cleaning photo"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#0049FC] hover:bg-[#0049FC]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (activeLightboxIndex + 1) % allPhotos.length;
                    setLightboxId(allPhotos[nextIdx].id);
                  }}
                  aria-label="Next home cleaning photo"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#0049FC] hover:bg-[#0049FC]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
