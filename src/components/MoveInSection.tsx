import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

gsap.registerPlugin(ScrollTrigger);

interface MoveInPhotoItem {
  id: string;
  src: string;
  alt: string;
  roomZone: string;
  caption: string;
  cropFocus: string;
}

export function MoveInSection() {
  const { featured, supporting } = MEDIA_ASSETS.moveInSection;
  const allPhotos: readonly MoveInPhotoItem[] = [featured, ...supporting];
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
        gsap.from('.movein-reveal', {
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

  const triptych = supporting.slice(0, 3);
  const handoverStrip = supporting.slice(3);

  return (
    <section
      id="move-in"
      ref={sectionRef}
      className="border-b border-white/10 bg-[#0A0A0C] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Band 1: Architectural Header Split */}
        <div className="movein-reveal grid grid-cols-1 gap-8 border-b border-white/15 pb-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7AA3FF]">
              Move-In &amp; Pre-Occupancy Cleaning
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.45rem,4.6vw,4.1rem)] font-bold leading-[1.02] tracking-tight text-white [text-wrap:balance]">
              Step Into a Fresh Start.
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-white/80">
              Before furniture arrives, DR. Q prepares vacant Lagos apartments and duplexes from
              ceiling trim to floor tiles—sanitizing fitted kitchens, bathrooms, wardrobes, stair
              railings, and windows so every room feels crisp from day one.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello DR. Q Cleaning & Fumigation Services, I would like to book Move-In Cleaning.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 shrink-0 items-center gap-2.5 bg-[#0049FC] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0039CC] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book Move-In Cleaning</span>
              </a>

              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex h-12 shrink-0 items-center gap-2 border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0A0A0C] tabular-nums whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Band 2: Full-Width Panoramic Architectural Hero Frame */}
        <div className="movein-reveal mt-10 border border-white/15 bg-black">
          <button
            type="button"
            onClick={() => setLightboxId(featured.id)}
            aria-label={`Inspect featured move-in photo: ${featured.roomZone}`}
            className="group relative block aspect-[4/3.1] w-full overflow-hidden bg-black text-left sm:aspect-[16/9] lg:max-h-[540px]"
          >
            <img
              src={featured.src}
              alt={featured.alt}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover ${featured.cropFocus} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
            />
            <span
              aria-hidden="true"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#0A0A0C]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 bg-[#0A0A0C] px-5 py-4 sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7AA3FF]">
                {featured.roomZone}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/85">{featured.caption}</p>
            </div>
            <span className="shrink-0 text-xs font-semibold text-white/60 tabular-nums">
              01 / {String(allPhotos.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Band 3: Kitchen, Bathroom & Grand Hall Feature Triptych */}
        <div className="mt-12 sm:mt-14">
          <div className="movein-reveal flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Ready for Occupancy &middot; Kitchen, Bathroom &amp; Rooms
            </p>
            <p className="text-xs text-white/60">
              Select any photograph to inspect full room finish
            </p>
          </div>

          <div
            data-testid="movein-triptych"
            className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-7"
          >
            {triptych.map((item, idx) => (
              <article key={item.id} className="movein-reveal group flex flex-col">
                <button
                  type="button"
                  onClick={() => setLightboxId(item.id)}
                  aria-label={`Inspect move-in photo: ${item.roomZone}`}
                  className="relative aspect-[4/4.5] w-full overflow-hidden border border-white/12 bg-black"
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
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center bg-[#0049FC] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>

                <div className="mt-4 border-t border-white/15 pt-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-base font-bold tracking-tight text-white">
                      {item.roomZone}
                    </h3>
                    <span className="shrink-0 text-xs font-semibold text-[#7AA3FF] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/70">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Band 4: Architectural Walkthrough Strip (Halls, Staircases, Foyers & Living Suites) */}
          {handoverStrip.length > 0 && (
            <div
              data-testid="movein-handover-strip"
              className="mt-10 grid grid-cols-2 gap-4 border-t border-white/12 pt-10 lg:grid-cols-4 lg:gap-6"
            >
              {handoverStrip.map((item, idx) => (
                <article key={item.id} className="movein-reveal group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setLightboxId(item.id)}
                    aria-label={`Inspect move-in photo: ${item.roomZone}`}
                    className="relative aspect-[4/3.8] w-full overflow-hidden border border-white/12 bg-black"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover ${item.cropFocus} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                    />
                  </button>

                  <div className="mt-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold tracking-tight text-white">
                        {item.roomZone}
                      </h3>
                      <span className="shrink-0 text-[11px] font-semibold text-[#7AA3FF] tabular-nums">
                        {String(idx + 4).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-white/65 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full-Frame Room Inspection Lightbox */}
      {activeLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.roomZone}
          onClick={() => setLightboxId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col border border-white/15 bg-[#0A0A0C]"
          >
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7AA3FF]">
                  {activeLightboxPhoto.roomZone}
                </p>
                <p className="text-xs text-white/65 tabular-nums">
                  {String(activeLightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(allPhotos.length).padStart(2, '0')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Close move-in photo inspection"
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
                  aria-label="Previous move-in photo"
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
                  aria-label="Next move-in photo"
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
