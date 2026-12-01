import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, MessageCircle, Pause, Phone, Play } from 'lucide-react';
import { BUSINESS_INFO, PRIMARY_SERVICES } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-anim', {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-media-reveal', {
          scale: 1.04,
          opacity: 0,
          duration: 1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
    }, heroRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const toggleVideo = () => {
    if (!playVideo) {
      setPlayVideo(true);
      requestAnimationFrame(() => {
        videoRef.current?.play().catch(() => {});
      });
    } else {
      videoRef.current?.pause();
      setPlayVideo(false);
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="border-b border-[#0A0A0C]/10 bg-white pt-22 pb-8 sm:pt-24 sm:pb-10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Asymmetric Split Architectural Hero */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-1 lg:py-2">
            <div className="space-y-5">
              {/* Official DR. Q Seal Lockup */}
              <div className="hero-anim flex items-center gap-4">
                <img
                  src={MEDIA_ASSETS.brand.logo}
                  alt={MEDIA_ASSETS.brand.logoAlt}
                  className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover border border-[#0A0A0C]/15 shrink-0"
                />
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0049FC]">
                    Lagos, Nigeria
                  </p>
                  <p className="text-sm font-semibold text-[#0A0A0C]">
                    {BUSINESS_INFO.brandName}
                  </p>
                </div>
              </div>

              <h1 className="hero-anim font-display text-[clamp(2.6rem,4.9vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-[#0A0A0C] [text-wrap:balance]">
                Precision cleaning &amp; fumigation for Lagos spaces.
              </h1>

              <p className="hero-anim max-w-xl text-base sm:text-lg leading-relaxed text-[#4E5664]">
                From move-in apartment handovers and sofa extraction to post-construction detailing
                and targeted fumigation, DR. Q restores residential and commercial interiors to an
                inspection-ready finish.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="hero-anim flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2.5 bg-[#0049FC] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0039CC] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book via WhatsApp</span>
                </a>

                <a
                  href="#services"
                  className="inline-flex h-12 items-center gap-2 border border-[#0A0A0C] px-6 text-sm font-semibold text-[#0A0A0C] transition-colors duration-200 hover:bg-[#0A0A0C] hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>Explore Services</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Direct Verified Contact Strip */}
            <div className="hero-anim flex flex-col gap-2 border-t border-[#0A0A0C]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-[#4E5664]">
                <span className="font-medium text-[#0A0A0C]">{BUSINESS_INFO.address}</span>
              </div>
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0049FC] tabular-nums hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Large Cleaning Photography Column */}
          <div className="hero-media-reveal lg:col-span-6 flex flex-col">
            <div className="relative flex-1 overflow-hidden bg-[#0A0A0C] aspect-[4/4.2] lg:aspect-auto lg:min-h-[470px]">
              <img
                src={MEDIA_ASSETS.hero.mainImage}
                alt={MEDIA_ASSETS.hero.mainAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />

              {playVideo && (
                <video
                  ref={videoRef}
                  src={MEDIA_ASSETS.hero.walkthroughVideo}
                  poster={MEDIA_ASSETS.hero.mainImage}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}

              {/* Crisp Black Architectural Bottom Strip */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-[#0A0A0C]/90 px-5 py-4 text-white backdrop-blur-xs">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6694FF]">
                    Completed Residence · Lagos
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                    Double-height marble &amp; tiled interior finishing
                  </p>
                </div>

                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={playVideo ? 'Show crisp residence photograph' : 'Play walkthrough video'}
                  className="inline-flex h-10 items-center gap-2 border border-white/25 px-3.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#0A0A0C] whitespace-nowrap shrink-0"
                >
                  {playVideo ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Photo View</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Walkthrough</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Core Disciplines Strip Below Hero Split */}
        <div className="mt-7 grid grid-cols-2 gap-px border border-[#0A0A0C]/12 bg-[#0A0A0C]/12 lg:grid-cols-4">
          {PRIMARY_SERVICES.map((svc) => (
            <a
              key={svc.id}
              href="#services"
              className="group flex flex-col justify-between bg-[#F4F6FA] p-4 sm:p-5 transition-colors hover:bg-[#0A0A0C] hover:text-white"
            >
              <span className="text-xs font-semibold text-[#0049FC] tabular-nums group-hover:text-[#6694FF]">
                {svc.index}
              </span>
              <span className="mt-2 font-display text-base sm:text-lg font-semibold leading-snug">
                {svc.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
