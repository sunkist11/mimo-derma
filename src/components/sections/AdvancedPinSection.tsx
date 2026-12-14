import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_TEXT = "It's Advanced!";

export default function AdvancedPinSection() {
  const outerRef = useRef<HTMLElement | null>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const pillarsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const validChars = charsRef.current.filter(Boolean);

      gsap.set(validChars, {
        opacity: 0.14,
        filter: 'blur(16px)',
        y: 32,
      });
      gsap.set(copyRef.current, { opacity: 0, y: 36 });
      gsap.set(pillarsRef.current, { opacity: 0, y: 40 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outer,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
        },
      });

      tl.to(validChars, {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        stagger: 0.045,
        duration: 1.1,
        ease: 'power2.out',
      })
        .to(
          copyRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
          },
          '-=0.25'
        )
        .to(
          pillarsRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
          },
          '-=0.3'
        );
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={outerRef}
      aria-label="AI 정밀 피부과학"
      className="relative bg-[#101010] text-white border-t border-white/10 lg:h-[220vh]"
    >
      {/* Pure CSS sticky stage avoids GSAP pin-spacer DOM reparenting issues with React unmounting */}
      <div className="lg:sticky lg:top-0 min-h-screen flex items-center overflow-hidden py-28 lg:py-0">
        {/* Subtle architectural gold aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full bg-[#FCA400]/[0.07] blur-[140px]"
        />

        <div className="section-container relative z-10 w-full">
          <div className="text-center max-w-[1440px] mx-auto">
            <p className="font-sub-en text-xs sm:text-sm tracking-[0.3em] text-[#FCA400] mb-6 lg:mb-8">
              AI-DRIVEN PRECISION DERMATOLOGY
            </p>

            {/* Screen-filling Giant Typography with per-letter blur->sharp reveal */}
            <h2
              aria-label={HEADLINE_TEXT}
              className="font-display-en text-[clamp(48px,10.5vw,182px)] leading-[0.98] tracking-[-0.04em] text-white select-none mb-10 lg:mb-14"
            >
              {HEADLINE_TEXT.split('').map((char, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    charsRef.current[idx] = el;
                  }}
                  className={`inline-block will-change-[transform,opacity,filter] ${
                    char === '!' ? 'text-[#FCA400]' : ''
                  }`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h2>

            {/* Subsequent Editorial Copy */}
            <div ref={copyRef} className="max-w-3xl mx-auto mb-14 lg:mb-16">
              <p className="text-[20px] sm:text-[26px] lg:text-[32px] font-semibold leading-[1.48] tracking-[-0.02em] text-white/95 text-balance">
                AI와 함께 더 앞선 피부과학,{' '}
                <span className="text-[#FCA400]">미모최강피부과</span>는 정밀
                진단에 AI 기술을 더해 맞춤 시술을 완성했습니다.
              </p>
            </div>

            {/* 3 Editorial Pillars separated by hairlines */}
            <div
              ref={pillarsRef}
              className="grid grid-cols-1 md:grid-cols-3 border-t border-white/15 pt-10 gap-8 md:gap-0 md:divide-x md:divide-white/15 text-left"
            >
              <div className="md:pr-10">
                <p className="font-display-en text-sm text-[#FCA400] mb-3">
                  01
                </p>
                <h3 className="text-xl font-bold text-white mb-2">
                  3D 멀티스펙트럼 피부 스캔
                </h3>
                <p className="text-sm sm:text-[15px] text-white/60 leading-relaxed">
                  육안으로 보이지 않는 진피 색소, 혈관 분포, 모공 깊이, 처짐
                  각도를 고해상도 광학 데이터로 수치화합니다.
                </p>
              </div>
              <div className="md:px-10">
                <p className="font-display-en text-sm text-[#FCA400] mb-3">
                  02
                </p>
                <h3 className="text-xl font-bold text-white mb-2">
                  AI 피부층 시뮬레이션 분석
                </h3>
                <p className="text-sm sm:text-[15px] text-white/60 leading-relaxed">
                  축적된 임상 피부 패턴을 기반으로 부위별 최적 에너지 깊이와
                  스킨부스터 배합 비율을 정밀하게 예측합니다.
                </p>
              </div>
              <div className="md:pl-10">
                <p className="font-display-en text-sm text-[#FCA400] mb-3">
                  03
                </p>
                <h3 className="text-xl font-bold text-white mb-2">
                  전문의 1:1 커스텀 프로토콜
                </h3>
                <p className="text-sm sm:text-[15px] text-white/60 leading-relaxed">
                  AI 진단 데이터 위에 피부과 전문의의 해부학적 감각을 더해 가장
                  자연스럽고 오래 유지되는 결과를 설계합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
