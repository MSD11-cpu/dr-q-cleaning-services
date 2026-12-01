import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import { MEDIA_ASSETS, type MediaAsset, type MediaCategory, type VideoAsset } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

type FilterOption = 'all' | MediaCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'residential', label: 'Residential & Move-In' },
  { id: 'upholstery', label: 'Sofa & Rugs' },
  { id: 'fumigation', label: 'Fumigation' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [activePhoto, setActivePhoto] = useState<MediaAsset | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const filteredPhotos =
    filter === 'all'
      ? MEDIA_ASSETS.gallery
      : MEDIA_ASSETS.gallery.filter((item) => item.category === filter);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.gallery-card', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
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
    if (!activePhoto && !activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhoto(null);
        setActiveVideo(null);
      } else if (activePhoto && e.key === 'ArrowRight') {
        const idx = filteredPhotos.findIndex((p) => p.id === activePhoto.id);
        if (idx >= 0) setActivePhoto(filteredPhotos[(idx + 1) % filteredPhotos.length]);
      } else if (activePhoto && e.key === 'ArrowLeft') {
        const idx = filteredPhotos.findIndex((p) => p.id === activePhoto.id);
        if (idx >= 0) {
          setActivePhoto(filteredPhotos[(idx - 1 + filteredPhotos.length) % filteredPhotos.length]);
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePhoto, activeVideo, filteredPhotos]);

  const stepPhoto = (delta: number) => {
    if (!activePhoto || filteredPhotos.length === 0) return;
    const idx = filteredPhotos.findIndex((p) => p.id === activePhoto.id);
    if (idx < 0) return;
    setActivePhoto(filteredPhotos[(idx + delta + filteredPhotos.length) % filteredPhotos.length]);
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="border-b border-[#0A0A0C]/10 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 border-b border-[#0A0A0C]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0049FC]">
              Field Documentation
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#0A0A0C] [text-wrap:balance]">
              Completed projects &amp; active site logs.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter project photography by category"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 border border-[#0A0A0C]/12 bg-[#F4F6FA] p-1 shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0049FC] text-white'
                      : 'text-[#4E5664] hover:text-[#0A0A0C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Balanced Photography Grid */}
        <div
          data-testid="gallery-grid"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredPhotos.map((item, idx) => {
            const isFeatured = idx === 0 && filter === 'all';
            return (
              <figure
                key={item.id}
                className={`gallery-card group flex flex-col ${isFeatured ? 'lg:col-span-2' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setActivePhoto(item)}
                  aria-label={`Inspect project photo: ${item.caption}`}
                  className={`relative w-full overflow-hidden border border-[#0A0A0C]/12 bg-[#F4F6FA] text-left ${
                    isFeatured
                      ? 'aspect-[4/4.2] lg:aspect-auto lg:flex-1 lg:min-h-[380px]'
                      : 'aspect-[4/4.2]'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="sr-only">Open full photo view</span>
                </button>
                <figcaption className="mt-3 flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#0049FC]">{item.sectionTag}</span>
                  <span className="text-sm font-semibold leading-snug text-[#0A0A0C]">
                    {item.caption}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* On-Site Video Walkthroughs */}
        <div className="mt-16 border-t border-[#0A0A0C]/12 pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0049FC]">
                Walkthrough Videos
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0C]">
                Unedited footage from Lagos assignments.
              </h3>
            </div>
            <p className="text-xs text-[#4E5664]">Select a clip to watch with sound</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MEDIA_ASSETS.videos.map((vid) => (
              <div key={vid.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  aria-label={`Play field video: ${vid.title}`}
                  className="group relative aspect-[16/10] w-full overflow-hidden border border-[#0A0A0C]/12 bg-[#0A0A0C] text-left"
                >
                  <img
                    src={vid.poster}
                    alt={vid.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/80 via-[#0A0A0C]/20 to-transparent"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center bg-[#0049FC] text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                      <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                </button>
                <div className="mt-3">
                  <p className="font-display text-xl font-bold text-[#0A0A0C]">{vid.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E5664]">{vid.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/92 p-4 sm:p-8"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col bg-[#0A0A0C] text-white border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
              <p className="text-xs font-semibold text-[#6694FF]">{activePhoto.sectionTag}</p>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close image lightbox"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 overflow-hidden bg-black flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/15 px-5 py-4">
              <p className="text-sm text-white">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => stepPhoto(-1)}
                  aria-label="Previous project photo"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/25 hover:bg-white/10"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepPhoto(1)}
                  aria-label="Next project photo"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/25 hover:bg-white/10"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Lightbox */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/92 p-4 sm:p-8"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative flex w-full max-w-3xl flex-col bg-[#0A0A0C] text-white border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
              <p className="font-display text-lg font-bold">{activeVideo.title}</p>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center">
              <video
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[72vh] w-full"
              />
            </div>
            <p className="px-5 py-3.5 text-xs text-white/75">{activeVideo.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
