import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, MessageCircle, Pause, Play } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

export interface HeroProps {
  videoSrc?: string;
  autoPlayVideo?: boolean;
}

export function Hero({
  videoSrc = MEDIA_ASSETS.hero.video,
  autoPlayVideo = false,
}: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showVideo, setShowVideo] = useState(autoPlayVideo);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.to('.hero-bg-drift', {
          scale: 1.06,
          duration: 14,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      });
    }, heroRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const toggleVideo = () => {
    if (!showVideo) {
      setShowVideo(true);
      requestAnimationFrame(() => {
        videoRef.current?.play().catch(() => {});
      });
    } else {
      videoRef.current?.pause();
      setShowVideo(false);
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden bg-[#061813] text-[#FBF9F5]"
    >
      {/* Full-bleed crisp architectural interior backdrop + optional full-screen business video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={MEDIA_ASSETS.hero.poster}
          alt={MEDIA_ASSETS.hero.fallbackAlt}
          referrerPolicy="no-referrer"
          className="hero-bg-drift h-full w-full object-cover object-[center_45%]"
        />

        {showVideo && !videoFailed && videoSrc ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={videoSrc}
            poster={MEDIA_ASSETS.hero.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
          />
        ) : null}

        {/* Measured directional scrim: deep emerald-charcoal left for crisp text, open luminous interior right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#051510]/92 via-[#09231B]/52 to-[#051510]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#051510]/88 via-[#071E17]/55 to-[#051510]/15"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pt-28 pb-12 sm:px-8 sm:pb-14">
        <div className="max-w-3xl">
          <p className="hero-reveal mb-5 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#DFD4BC]">
            Lagos, Nigeria &middot; Cleaning &amp; Fumigation Specialists
          </p>

          <h1 className="hero-reveal font-display text-[clamp(2.65rem,5.4vw,4.75rem)] font-semibold leading-[1.04] tracking-tight text-[#FBF9F5] [text-wrap:balance]">
            Spaces restored to quiet, spotless precision.
          </h1>

          <p className="hero-reveal mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#E7E3D8]">
            {BUSINESS_INFO.fullRegisteredStyle} delivers residential deep cleaning,
            post-construction finishing, upholstery extraction, window detailing, and
            targeted fumigation across Lagos.
          </p>

          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 bg-[#FBF9F5] px-6 text-sm font-semibold text-[#0B2B22] transition-colors duration-200 hover:bg-[#EFECE4] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book Cleaning on WhatsApp</span>
            </a>

            <a
              href="#services"
              className="inline-flex h-12 items-center gap-2 border border-[#FBF9F5]/35 bg-[#061813]/35 px-6 text-sm font-medium text-[#FBF9F5] backdrop-blur-xs transition-colors duration-200 hover:bg-white/15 whitespace-nowrap shrink-0"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Hairline Metadata Strip */}
        <div className="hero-reveal mt-12 flex flex-col gap-4 border-t border-[#FBF9F5]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:text-sm text-[#DFD9CE]">
            <span>{BUSINESS_INFO.address}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              &middot;
            </span>
            <a
              href={BUSINESS_INFO.telHref}
              className="tabular-nums underline-offset-4 hover:underline text-[#FBF9F5]"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          {!videoFailed && videoSrc && (
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={showVideo ? 'Return to still interior view' : 'Play background walkthrough video'}
              className="inline-flex w-fit items-center gap-2 border border-[#FBF9F5]/25 bg-[#061813]/45 px-3.5 py-2 text-xs font-medium text-[#FBF9F5]/90 backdrop-blur-xs transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
            >
              {showVideo ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Still View</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play Field Video</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
