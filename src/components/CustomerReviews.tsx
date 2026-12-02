import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Star } from 'lucide-react';
import { GOOGLE_REVIEWS, GOOGLE_REVIEW_SOURCE } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={
            i < count
              ? 'h-3.5 w-3.5 shrink-0 fill-[#E8C07A] text-[#E8C07A]'
              : 'h-3.5 w-3.5 shrink-0 text-[#8CA0BC]/35'
          }
        />
      ))}
    </div>
  );
}

export function CustomerReviews() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.reviews-reveal', {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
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

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative scroll-mt-20 ambient-illumination-deep border-t border-[#B9CBE8]/10 bg-[#07111F] text-[#F4F7FC] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Header: statement + Google rating summary */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="reviews-reveal lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8FB7F5]">
              Client Reviews
            </p>
            <h2 className="mt-3 font-display text-sheen text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.025em] [text-wrap:balance]">
              What Lagos clients say after the visit.
            </h2>
            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#A7B7CD]">
              Unedited words from homes and offices we have cleaned. Every review below is
              published on our Google Business Profile.
            </p>
          </div>

          <div className="reviews-reveal lg:col-span-5">
            <div className="surface-glass-dark flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl font-semibold leading-none text-[#F4F7FC] tabular-nums">
                    {GOOGLE_REVIEW_SOURCE.rating.toFixed(1)}
                  </span>
                  <span className="text-xs font-medium text-[#8CA0BC]">out of 5</span>
                </div>
                <div className="mt-3">
                  <Stars count={5} />
                </div>
                <p className="mt-2.5 text-xs text-[#8CA0BC]">
                  {GOOGLE_REVIEW_SOURCE.totalReviews} Google reviews
                </p>
              </div>

              <a
                href={GOOGLE_REVIEW_SOURCE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#B9CBE8]/25 bg-white/[0.05] px-4 py-3 text-xs font-semibold text-[#8FB7F5] transition-colors hover:border-[#8FB7F5] hover:bg-white/[0.09] whitespace-nowrap shrink-0"
              >
                <span>Read on Google</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Review grid: 5 reviews + a sixth cell that links to the full Google listing */}
        <div className="mt-14 grid grid-cols-1 gap-px border border-[#B9CBE8]/15 bg-[#B9CBE8]/15 sm:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map((review) => (
            <figure
              key={review.author}
              className="reviews-reveal flex h-full flex-col justify-between gap-6 bg-[#0A1424] p-7 sm:p-8"
            >
              <div className="space-y-4">
                <Stars count={review.stars} />
                <blockquote className="text-sm leading-relaxed text-[#D3DEEE]">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
              </div>

              <figcaption className="flex items-center gap-3 border-t border-[#B9CBE8]/12 pt-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B9CBE8]/25 bg-white/[0.05] text-[11px] font-semibold uppercase text-[#8FB7F5]"
                >
                  {review.author.trim().charAt(0)}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-[#F4F7FC]">
                    {review.author}
                  </span>
                  <span className="block text-[11px] text-[#8CA0BC]">
                    Google review &middot; {review.when}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
          <a
            href={GOOGLE_REVIEW_SOURCE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="reviews-reveal group flex h-full flex-col justify-between gap-6 bg-[#0B1626] p-7 transition-colors hover:bg-[#0E1C30] sm:p-8"
          >
            <div className="space-y-4">
              <Stars count={5} />
              <p className="font-display text-lg font-semibold leading-snug text-[#F4F7FC]">
                See all {GOOGLE_REVIEW_SOURCE.totalReviews} reviews on our Google listing.
              </p>
              <p className="text-sm leading-relaxed text-[#A7B7CD]">
                Read every rating and verify the {GOOGLE_REVIEW_SOURCE.rating.toFixed(1)} average
                directly on Google.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8FB7F5]">
              <span>Open Google reviews</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-[#8CA0BC]/85">
          {GOOGLE_REVIEW_SOURCE.capturedNote} on the {GOOGLE_REVIEW_SOURCE.listingName} listing.
        </p>
      </div>
    </section>
  );
}
