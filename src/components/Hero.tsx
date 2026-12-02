import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppUrl } from '../utils/booking';

const headlineLines = [
  ['A cleaner', 'space.'],
  ['A better', 'standard.'],
];

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-kicker', {
          y: 14, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.15,
        });
        gsap.from('.hero-word', {
          yPercent: 115, opacity: 0, rotate: 2, duration: 1.05,
          stagger: 0.11, ease: 'power4.out', delay: 0.25,
        });
        gsap.from('.hero-copy, .hero-actions, .hero-contact', {
          y: 18, opacity: 0, duration: 0.8, stagger: 0.12,
          ease: 'power3.out', delay: 0.75,
        });
        gsap.from('.hero-video-frame', {
          scale: 1.06, duration: 2.2, ease: 'power2.out',
        });
      });
      return () => motion.revert();
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative isolate min-h-[92svh] overflow-hidden bg-[#07111F] pt-32 pb-12 text-[#F4F7FC] sm:pt-36 lg:min-h-[100svh] lg:pt-40"
    >
      <div className="hero-video-frame absolute inset-0 -z-20 overflow-hidden">
        <video
          className="h-full w-full object-cover object-[50%_42%]"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={MEDIA_ASSETS.hero.mainImage}
          aria-hidden="true"
        >
          <source src="/assets/aistudio/dr-q-hero-background.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,13,25,0.94)_0%,rgba(5,13,25,0.82)_48%,rgba(5,13,25,0.55)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#07111F_0%,transparent_46%,rgba(7,17,31,0.2)_100%)]" />
      <div className="hero-glow-line pointer-events-none absolute -right-32 top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#2456A0]/20 blur-[110px]" />

      <div className="mx-auto flex min-h-[calc(92svh-8rem)] max-w-[1320px] flex-col justify-between px-5 sm:px-8 lg:min-h-[calc(100svh-10rem)]">
        <div className="max-w-5xl">
          <div className="hero-kicker mb-8 flex items-center gap-3">
            <img
              src={MEDIA_ASSETS.brand.logo}
              alt={MEDIA_ASSETS.brand.logoAlt}
              className="h-12 w-12 rounded-full border border-white/25 bg-white object-contain p-0.5 sm:h-14 sm:w-14"
            />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9BBDF2] sm:text-[11px]">
                Lagos, Nigeria
              </p>
              <p className="mt-1 max-w-[260px] font-display text-xs font-semibold leading-snug text-white sm:max-w-none sm:text-sm">
                {BUSINESS_INFO.brandName}
              </p>
            </div>
          </div>

          <p className="hero-kicker mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B8CFF5] sm:text-xs">
            Cleaning · Upholstery · Residential care
          </p>

          <h1 className="font-display max-w-4xl text-[clamp(3.1rem,8.2vw,7.2rem)] font-semibold leading-[0.96] tracking-[-0.055em] [text-wrap:balance]">
            {headlineLines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                {line.map((word, j) => (
                  <span
                    key={word}
                    className={`hero-word text-sheen mr-[0.22em] inline-block ${i === 1 && j === 1 ? 'sheen-accent' : ''}`}
                  >
                    {word}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-copy mt-7 max-w-xl text-sm leading-7 text-[#D0D9E8] sm:mt-9 sm:text-base sm:leading-8">
            Deep property resets, sofa and upholstery cleaning, residential care, and move-in
            cleaning, delivered with care across Lagos.
          </p>

          <div className="hero-actions mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-cta inline-flex h-14 items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 sm:w-fit"
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#07111F]">
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              </span>
              <span>Book via WhatsApp</span>
              <ArrowDownRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#before-after"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/[0.06] px-7 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:border-[#9BBDF2]/70 hover:bg-white/10 sm:w-fit"
            >
              Explore our work
              <ArrowDownRight className="h-4 w-4 text-[#9BBDF2]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-contact mt-16 flex flex-col gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-xs leading-relaxed text-[#C2CDDE]">
            {BUSINESS_INFO.address}
          </p>
          <a
            href={BUSINESS_INFO.telHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#DCE8FA] transition-colors hover:text-[#8FB7F5]"
          >
            <Phone className="h-4 w-4 text-[#8FB7F5]" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
