import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

gsap.registerPlugin(ScrollTrigger);

const ROW_ONE_SPANS = [
  'col-span-2 lg:col-span-5',
  'col-span-1 lg:col-span-4',
  'col-span-1 lg:col-span-3',
];

export function SofaUpholsterySection() {
  const photos = MEDIA_ASSETS.upholsterySection;
  const [featuredId, setFeaturedId] = useState<string>(photos[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);

  const featuredIndex = Math.max(
    0,
    photos.findIndex((p) => p.id === featuredId)
  );
  const featuredPhoto = photos[featuredIndex] ?? photos[0];
  const supportingPhotos = photos.filter((p) => p.id !== featuredPhoto.id);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.sofa-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.8,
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

  const rowOne = supportingPhotos.slice(0, 3);
  const rowTwo = supportingPhotos.slice(3);

  return (
    <section
      id="upholstery"
      ref={sectionRef}
      className="border-b border-[#0A0A0C]/10 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top Editorial Asymmetric Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typography, Copy & CTA */}
          <div className="sofa-reveal lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0049FC]">
                  Sofa &amp; Upholstery Cleaning
                </p>
                <h2 className="mt-3 font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-bold leading-[1.03] tracking-tight text-[#0A0A0C] [text-wrap:balance]">
                  Give Your Sofa a Fresh Start.
                </h2>
              </div>

              <p className="text-base leading-relaxed text-[#4E5664]">
                DR. Q services residential and commercial upholstery across Lagos—lifting embedded
                soil, spills, and dust from sofas, recliners, tufted bed frames, lounge chairs, and
                textured area rugs with rotary brush agitation, wet-dry extraction, and industrial
                air-mover drying.
              </p>

              {/* Factual Disciplines Index */}
              <div className="divide-y divide-[#0A0A0C]/12 border-t border-b border-[#0A0A0C]/12 text-sm text-[#0A0A0C]">
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <span className="font-medium">Fabric Sofas, Sectionals &amp; Recliners</span>
                  <span className="text-xs font-semibold text-[#0049FC] tabular-nums">01</span>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <span className="font-medium">Tufted Bed Frames &amp; Lounge Seating</span>
                  <span className="text-xs font-semibold text-[#0049FC] tabular-nums">02</span>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <span className="font-medium">Area Rug Foam Wash &amp; Air-Mover Drying</span>
                  <span className="text-xs font-semibold text-[#0049FC] tabular-nums">03</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello DR. Q Cleaning & Fumigation Services, I would like to book Sofa / Upholstery Cleaning.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 bg-[#0049FC] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0039CC] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book Sofa Cleaning</span>
              </a>

              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex h-12 items-center gap-2 border border-[#0A0A0C] px-5 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-[#0A0A0C] hover:text-white tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Large Immersive Featured Photograph */}
          <div className="sofa-reveal lg:col-span-7 flex flex-col">
            <div
              data-testid="sofa-featured-frame"
              className="flex flex-col overflow-hidden border border-[#0A0A0C]/15 bg-[#0A0A0C]"
            >
              <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#F4F6FA] lg:aspect-[6/4.4]">
                <img
                  key={featuredPhoto.id}
                  src={featuredPhoto.src}
                  alt={featuredPhoto.alt}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 h-full w-full object-cover ${featuredPhoto.cropFocus} transition-opacity duration-300`}
                />
              </div>

              {/* Crisp Black Bottom Caption Bar */}
              <div className="flex shrink-0 items-end justify-between gap-4 bg-[#0A0A0C] px-5 py-4 sm:px-6 sm:py-5 text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7AA3FF]">
                    {featuredPhoto.tag}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white">
                    {featuredPhoto.caption}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-white/70 tabular-nums">
                  0{featuredIndex + 1} / 0{photos.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Creative Editorial Photo Cluster */}
        <div className="mt-10 space-y-5">
          <div className="sofa-reveal flex flex-wrap items-center justify-between gap-2 border-t border-[#0A0A0C]/10 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4E5664]">
              In the Field &middot; Real Upholstery &amp; Rug Assignments
            </p>
            <p className="text-xs text-[#4E5664]">
              Select any photograph to inspect it in the main frame
            </p>
          </div>

          {/* Row 1: Asymmetric 5 / 4 / 3 Mosaic */}
          <div
            data-testid="sofa-supporting-grid"
            className="grid grid-cols-2 gap-4 lg:grid-cols-12 lg:gap-5"
          >
            {rowOne.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFeaturedId(item.id)}
                aria-label={`View upholstery photo: ${item.tag}`}
                className={`sofa-reveal group flex flex-col overflow-hidden border border-[#0A0A0C]/15 bg-[#0A0A0C] text-left transition-colors hover:border-[#0049FC] ${
                  ROW_ONE_SPANS[idx] ?? 'col-span-1 lg:col-span-4'
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#F4F6FA] ${
                    idx === 0
                      ? 'aspect-[16/10] lg:aspect-auto lg:h-[290px]'
                      : 'aspect-[4/3.8] lg:aspect-auto lg:h-[290px]'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`h-full w-full object-cover ${item.cropFocus} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center bg-[#0A0A0C] px-3.5 py-3 sm:px-4 sm:py-3.5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7AA3FF]">
                    {item.tag}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium leading-snug text-white line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Row 2: Clean 4-Column Horizontal Rhythm */}
          {rowTwo.length > 0 && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
              {rowTwo.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFeaturedId(item.id)}
                  aria-label={`View upholstery photo: ${item.tag}`}
                  className="sofa-reveal group flex flex-col overflow-hidden border border-[#0A0A0C]/15 bg-[#0A0A0C] text-left transition-colors hover:border-[#0049FC]"
                >
                  <div className="relative aspect-[4/3.8] w-full overflow-hidden bg-[#F4F6FA]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className={`h-full w-full object-cover ${item.cropFocus} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center bg-[#0A0A0C] px-3.5 py-3 sm:px-4 sm:py-3.5 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7AA3FF]">
                      {item.tag}
                    </p>
                    <p className="mt-1 text-xs font-medium leading-snug text-white line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
