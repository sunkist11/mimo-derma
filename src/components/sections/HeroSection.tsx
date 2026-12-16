import { useEffect, useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight, ArrowDown } from 'lucide-react';
import { HERO_SLIDES } from '../../data/clinicData';
import ClinicImage from '../ClinicImage';

interface HeroSectionProps {
  onScrollToAi: () => void;
}

const SLIDE_DURATION = 6000;

export default function HeroSection({ onScrollToAi }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [progressKey, setProgressKey] = useState(0);

  const goToSlide = useCallback(
    (next: number) => {
      const normalized = (next + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized === activeIndex) return;
      setPrevIndex(activeIndex);
      setActiveIndex(normalized);
      setProgressKey((k) => k + 1);
    },
    [activeIndex]
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPrevIndex(activeIndex);
      setActiveIndex((curr) => (curr + 1) % HERO_SLIDES.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const exitingSlide = prevIndex !== null ? HERO_SLIDES[prevIndex] : null;

  return (
    <section
      aria-label="메인 비주얼"
      className="relative w-full h-screen min-h-[680px] max-h-[1120px] bg-white pt-[72px] lg:pt-[110px] overflow-hidden"
    >
      {/* Full-bleed image stage */}
      <div className="relative w-full h-full overflow-hidden bg-[#101010]">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.63,0.04,0.53,1)] ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <ClinicImage
                src={slide.image}
                alt={`${slide.line1} ${slide.line2}`}
                objectPosition={slide.imagePosition}
                className={`w-full h-full object-cover transition-transform duration-[6500ms] ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
              />
              {/* Measured cinematic contrast scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
            </div>
          );
        })}

        {/* Content Overlay */}
        <div className="relative z-20 h-full section-container flex flex-col justify-between py-10 lg:py-16">
          {/* Top Eyebrow & Brand Statement */}
          <div className="max-w-xl pt-4 lg:pt-8">
            <p className="font-sub-en text-[13px] lg:text-[15px] tracking-[0.26em] text-[#FCA400] font-bold mb-3">
              {currentSlide.eyebrow}
            </p>
            <p className="text-[16px] lg:text-[20px] font-medium text-white/90 leading-[1.6] max-w-[460px]">
              {currentSlide.description}
            </p>
            <p className="mt-3 inline-block rounded-sm bg-black/65 px-2.5 py-1 text-xs leading-relaxed text-white/90">
              홈페이지 제작 예시 · 실제 진료·예약 불가
            </p>
          </div>

          {/* Bottom-Left Monumental 2-Line Overlapping Animated Copy + Pagination */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-4">
            <div className="flex-1 min-w-0">
              {/* Overlapping headline transition container */}
              <div className="relative min-h-[120px] sm:min-h-[160px] lg:min-h-[250px] flex items-end mb-8 lg:mb-10">
                {exitingSlide && exitingSlide.id !== currentSlide.id && (
                  <div
                    key={`exit-${exitingSlide.id}-${progressKey}`}
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 pointer-events-none hero-text-exit"
                  >
                    <p className="text-[clamp(42px,6.2vw,118px)] font-bold text-white leading-[1.08] tracking-[-0.03em]">
                      <span className="block">{exitingSlide.line1}</span>
                      <span className="block">{exitingSlide.line2}</span>
                    </p>
                  </div>
                )}

                <h1
                  key={`enter-${currentSlide.id}-${progressKey}`}
                  className="text-[clamp(42px,6.2vw,118px)] font-bold text-white leading-[1.08] tracking-[-0.03em] hero-text-enter"
                >
                  <span className="block">{currentSlide.line1}</span>
                  <span className="block">
                    {currentSlide.line2}
                  </span>
                </h1>
              </div>

              {/* Left Pagination: ← 1 ●○○○ 4 → */}
              <div className="flex items-center gap-4 sm:gap-5">
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex - 1)}
                  className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#FCA400] hover:text-[#FCA400] luxury-transition cursor-pointer"
                  aria-label="이전 슬라이드"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <span className="font-display-en text-sm text-white tabular-nums">
                  {activeIndex + 1}
                </span>

                <div className="flex items-center gap-2" role="tablist" aria-label="슬라이드 선택">
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`${idx + 1}번 슬라이드: ${slide.line1}`}
                        onClick={() => goToSlide(idx)}
                        className={`relative h-2 rounded-full overflow-hidden luxury-transition cursor-pointer ${
                          active
                            ? 'w-12 sm:w-16 bg-white/30'
                            : 'w-2.5 bg-white/40 hover:bg-white/75'
                        }`}
                      >
                        {active && (
                          <span
                            key={progressKey}
                            className="absolute inset-y-0 left-0 bg-[#FCA400] hero-progress-fill"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <span className="font-display-en text-sm text-white/60 tabular-nums">
                  {HERO_SLIDES.length}
                </span>

                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex + 1)}
                  className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#FCA400] hover:text-[#FCA400] luxury-transition cursor-pointer"
                  aria-label="다음 슬라이드"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Subtle Scroll Down Action */}
            <button
              type="button"
              onClick={onScrollToAi}
              className="hidden lg:inline-flex items-center gap-3 text-white/80 hover:text-[#FCA400] luxury-transition self-end pb-1 cursor-pointer group"
            >
              <span className="font-sub-en text-xs tracking-[0.24em]">
                SCROLL TO AI CONSULT
              </span>
              <span className="w-10 h-10 rounded-full border border-white/30 group-hover:border-[#FCA400] flex items-center justify-center">
                <ArrowDown className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroTextEnter {
          0% {
            opacity: 0;
            transform: translateY(44px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes heroTextExit {
          0% {
            opacity: 0.7;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-38px);
          }
        }
        @keyframes heroProgressFill {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .hero-text-enter {
          animation: heroTextEnter 0.85s cubic-bezier(0.63, 0.04, 0.53, 1) forwards;
        }
        .hero-text-exit {
          animation: heroTextExit 0.65s cubic-bezier(0.63, 0.04, 0.53, 1) forwards;
        }
        .hero-progress-fill {
          animation: heroProgressFill ${SLIDE_DURATION}ms linear forwards;
        }
      `}</style>
    </section>
  );
}
