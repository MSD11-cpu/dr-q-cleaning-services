import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';

export function BeforeAfterSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);

  const pair = MEDIA_ASSETS.beforeAfter[activeIndex];

  return (
    <section
      id="before-after"
      className="border-b border-[#111C18]/10 bg-[#F1EDE4] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Narrative & Scene Selector */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F513E]">
                Before &amp; After
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-tight text-[#111C18] [text-wrap:balance]">
                Measured transformation from intake to final polish.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4B5B54]">
                Drag the divider across our field documentation frames to compare pre-service intake
                conditions with completed residential handovers.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#111C18]/12 pt-6">
              <p className="text-xs font-medium text-[#4B5B54]">Select transformation pair</p>
              <div className="flex flex-col gap-2">
                {MEDIA_ASSETS.beforeAfter.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setSliderPos(52);
                      }}
                      className={`flex items-start justify-between gap-4 border px-4 py-3.5 text-left transition-colors ${
                        isActive
                          ? 'border-[#0B2B22] bg-[#0B2B22] text-[#FBF9F5]'
                          : 'border-[#111C18]/15 bg-[#FBF9F5] text-[#111C18] hover:border-[#0B2B22]/50'
                      }`}
                    >
                      <div>
                        <p className="font-display text-lg font-semibold">{item.title}</p>
                        <p
                          className={`mt-1 text-xs leading-relaxed ${
                            isActive ? 'text-[#DFD9CE]' : 'text-[#4B5B54]'
                          }`}
                        >
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="mt-1 text-xs tabular-nums shrink-0">0{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Interactive Split Slider */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-[#111C18]/15 bg-[#0B2B22] aspect-[4/4.2] sm:aspect-[16/11] select-none">
              {/* After Layer (Base) */}
              <img
                src={pair.afterSrc}
                alt={pair.afterAlt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Before Layer (Clipped) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={pair.beforeSrc}
                  alt={pair.beforeAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Labels */}
              <div className="pointer-events-none absolute top-4 left-4 bg-[#061813]/85 px-3 py-1.5 text-xs font-medium text-[#FBF9F5]">
                {pair.beforeLabel}
              </div>
              <div className="pointer-events-none absolute top-4 right-4 bg-[#FBF9F5]/95 px-3 py-1.5 text-xs font-semibold text-[#0B2B22]">
                {pair.afterLabel}
              </div>

              {/* Divider Line & Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#FBF9F5] shadow"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[#FBF9F5] text-[#0B2B22] shadow-lg">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>

              {/* Accessible Range Input Overlay */}
              <label htmlFor="before-after-range" className="sr-only">
                Compare before and after cleaning result
              </label>
              <input
                id="before-after-range"
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="ba-slider absolute inset-0 z-10 h-full w-full cursor-ew-resize"
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#4B5B54]">
              <span>Slide left or right to inspect difference</span>
              <span className="tabular-nums">{sliderPos}% intake / {100 - sliderPos}% finished</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
