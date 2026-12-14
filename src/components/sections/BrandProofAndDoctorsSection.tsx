import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CalendarCheck } from 'lucide-react';
import { CLINIC_INFO, DOCTORS } from '../../data/clinicData';
import type { PageRoute } from '../../types/navigation';

gsap.registerPlugin(ScrollTrigger);

interface BrandProofAndDoctorsSectionProps {
  onNavigate: (route: PageRoute) => void;
}

interface MetricStat {
  id: string;
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  caption: string;
}

const STATS: MetricStat[] = [
  {
    id: 'founded',
    target: CLINIC_INFO.foundedYear,
    suffix: '',
    label: '개원연도 · AI 피부과학의 시작',
    caption: '강남 본점을 시작으로 정밀 피부 진단 기준 수립',
  },
  {
    id: 'satisfaction',
    target: 98.4,
    decimals: 1,
    suffix: '%',
    label: '내원 고객 시술 만족도',
    caption: '최근 12개월 초진·재진 고객 설문 집계 기준',
  },
  {
    id: 'authentic',
    target: 100,
    suffix: '%',
    label: '정품·정량 개봉 인증',
    caption: '울쎄라·써마지·스킨부스터 전 품목 실명 보증',
  },
  {
    id: 'branches',
    target: 3,
    suffix: '개 지점',
    label: '서울·경기 직영 네트워크',
    caption: '강남점 · 압구정점 · 일산점 동일 프로토콜',
  },
];

const BRANCH_FILTERS = ['전체', '강남점', '압구정점', '일산점'] as const;

export default function BrandProofAndDoctorsSection({
  onNavigate,
}: BrandProofAndDoctorsSectionProps) {
  const [selectedBranch, setSelectedBranch] =
    useState<(typeof BRANCH_FILTERS)[number]>('전체');
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const statsContainerRef = useRef<HTMLDivElement | null>(null);
  const statValueRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const marqueeWrapRef = useRef<HTMLDivElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const marqueeFillRef = useRef<HTMLSpanElement | null>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      // Odometer-style count-up numbers
      if (!prefersReduced && statsContainerRef.current) {
        STATS.forEach((stat, idx) => {
          const el = statValueRefs.current[idx];
          if (!el) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: stat.target,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statsContainerRef.current,
              start: 'top 80%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = stat.decimals
                ? obj.val.toFixed(stat.decimals)
                : Math.round(obj.val).toString();
            },
          });
        });
      }

      // Giant English Wordmark horizontal glide + gray -> white fill on scroll
      if (!prefersReduced && marqueeWrapRef.current && marqueeTrackRef.current) {
        gsap.fromTo(
          marqueeTrackRef.current,
          { xPercent: 8 },
          {
            xPercent: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: marqueeWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );

        if (marqueeFillRef.current) {
          gsap.fromTo(
            marqueeFillRef.current,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              ease: 'none',
              scrollTrigger: {
                trigger: marqueeWrapRef.current,
                start: 'top 85%',
                end: 'bottom 25%',
                scrub: 0.8,
              },
            }
          );
        }
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const filteredDoctors =
    selectedBranch === '전체'
      ? DOCTORS
      : DOCTORS.filter((d) => d.branch === selectedBranch);

  return (
    <div ref={wrapperRef}>
      {/* S5. White Contrast Section — Clinical Numbers & Standards */}
      <section
        aria-label="미모최강피부과의 약속"
        className="bg-white text-[#101010] section-py"
      >
        <div className="section-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-24">
            <div>
              <p className="font-sub-en text-xs sm:text-sm tracking-[0.26em] text-[#FCA400] font-bold mb-4 reveal-up">
                THE STANDARD OF TRUST
              </p>
              <h2 className="section-title text-[#101010] split-reveal">
                <span className="block">숫자가 증명하는 기준,</span>
                <span className="block">
                  미모최강의 <span className="text-[#FCA400]">진료 철학</span>
                </span>
              </h2>
            </div>

            <div className="max-w-[440px] lg:text-right reveal-up">
              <p className="text-[17px] sm:text-[19px] font-medium text-[#555555] leading-[1.65] mb-5">
                화려한 과장 대신 검증된 장비와 투명한 정품·정량 원칙으로 피부
                본연의 건강한 아름다움을 지킵니다.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'story' })}
                className="inline-flex items-center gap-2 text-[15px] font-bold text-[#101010] hover:text-[#FCA400] luxury-transition cursor-pointer"
              >
                브랜드 스토리 전체 보기
                <ArrowUpRight className="w-4 h-4 text-[#FCA400]" />
              </button>
            </div>
          </div>

          {/* 4-Column Odometer Metrics Grid */}
          <div
            ref={statsContainerRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#DDDDDD] divide-y sm:divide-y-0 sm:divide-x divide-[#DDDDDD]"
          >
            {STATS.map((stat, idx) => (
              <div key={stat.id} className="py-10 sm:px-7 first:sm:pl-0 last:sm:pr-0">
                <div className="font-display-en text-[clamp(44px,4.5vw,76px)] leading-none tracking-[-0.03em] text-[#101010] tabular-nums mb-4">
                  <span
                    ref={(el) => {
                      statValueRefs.current[idx] = el;
                    }}
                  >
                    {stat.decimals ? stat.target.toFixed(stat.decimals) : stat.target}
                  </span>
                  <span className="text-[#FCA400] text-[0.55em] ml-1 font-bold">
                    {stat.suffix}
                  </span>
                </div>
                <p className="text-[17px] font-bold text-[#101010] mb-1.5">
                  {stat.label}
                </p>
                <p className="text-sm text-[#666666] leading-relaxed">
                  {stat.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Giant Scroll-Linked Wordmark Band (Gray -> White Fill + Horizontal Motion) */}
      <div
        ref={marqueeWrapRef}
        aria-label="MIMOCHOEGANG DERMATOLOGY 브랜드 워드마크"
        className="bg-[#101010] py-20 lg:py-28 overflow-hidden select-none border-y border-white/10"
      >
        <div ref={marqueeTrackRef} className="whitespace-nowrap px-6">
          <div className="relative inline-block font-display-en text-[clamp(54px,9.5vw,168px)] leading-none tracking-[-0.03em]">
            {/* Base gray text */}
            <span className="text-white/15">
              {CLINIC_INFO.brandEn} · {CLINIC_INFO.brandEn}
            </span>
            {/* Scroll-filled luminous white + gold overlay */}
            <span
              ref={marqueeFillRef}
              aria-hidden="true"
              className="absolute inset-0 text-white"
            >
              MIMOCHOEGANG <span className="text-[#FCA400]">DERMATOLOGY</span> ·
              MIMOCHOEGANG <span className="text-[#FCA400]">DERMATOLOGY</span>
            </span>
          </div>
        </div>
      </div>

      {/* S6. Light Secondary (#F6F6F6) — 5 Doctors Showcase */}
      <section
        id="doctors-section"
        aria-label="미모최강피부과 의료진 소개"
        className="bg-[#F6F6F6] text-[#101010] section-py"
      >
        <div className="section-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-16">
            <div>
              <p className="font-sub-en text-xs sm:text-sm tracking-[0.26em] text-[#FCA400] font-bold mb-4 reveal-up">
                BOARD-CERTIFIED DERMATOLOGISTS
              </p>
              <h2 className="section-title text-[#101010] split-reveal">
                <span className="block">피부과 전문의 5인의</span>
                <span className="block">1:1 전담 책임 진료</span>
              </h2>
            </div>

            {/* Interactive Branch Filter Tabs */}
            <div
              role="tablist"
              aria-label="지점별 의료진 필터"
              className="inline-flex items-center gap-1.5 p-1.5 rounded-[12px] bg-white border border-[#DDDDDD] self-start lg:self-end reveal-up"
            >
              {BRANCH_FILTERS.map((branch) => {
                const active = selectedBranch === branch;
                return (
                  <button
                    key={branch}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedBranch(branch)}
                    className={`px-4 py-2 rounded-[9px] text-sm font-bold luxury-transition cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#101010] text-[#FCA400]'
                        : 'text-[#555555] hover:text-[#101010]'
                    }`}
                  >
                    {branch}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 Doctors Editorial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doc, idx) => (
              <article
                key={doc.id}
                className="group rounded-[24px] bg-white border border-[#E5E5E5] p-8 flex flex-col justify-between hover:border-[#FCA400] hover:-translate-y-1.5 luxury-transition reveal-up"
              >
                <div>
                  {/* Top Editorial Monogram Header */}
                  <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-[#EEEEEE]">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#777777] mb-2">
                        <span className="text-[#FCA400] font-bold">
                          {doc.branch}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{doc.title}</span>
                      </div>
                      <h3 className="text-[28px] font-bold text-[#101010] tracking-[-0.02em]">
                        {doc.name}{' '}
                        <span className="text-base font-medium text-[#666666]">
                          원장
                        </span>
                      </h3>
                      <p className="font-sub-en text-[11px] tracking-[0.2em] text-[#999999] mt-1">
                        {doc.accentCode}
                      </p>
                    </div>

                    {/* Architectural Doctor Monogram Seal */}
                    <div className="w-14 h-14 rounded-[16px] bg-[#101010] text-[#FCA400] flex flex-col items-center justify-center shrink-0 group-hover:bg-[#FCA400] group-hover:text-[#101010] luxury-transition">
                      <span className="font-display-en text-sm leading-none">
                        0{idx + 1}
                      </span>
                      <span className="text-[10px] font-bold mt-0.5">MD</span>
                    </div>
                  </div>

                  {/* Specialty */}
                  <p className="text-sm font-bold text-[#101010] mb-3">
                    {doc.specialty}
                  </p>

                  {/* Philosophy Quote */}
                  <p className="text-[15px] text-[#444444] leading-[1.65] mb-6">
                    &ldquo;{doc.quote}&rdquo;
                  </p>

                  {/* Credentials */}
                  <ul className="space-y-2 text-[13.5px] text-[#666666] mb-8">
                    {doc.credentials.map((cred) => (
                      <li key={cred} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="text-[#FCA400] font-bold leading-5"
                        >
                          ·
                        </span>
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'reservation',
                      preselectedBranch: doc.branch,
                    })
                  }
                  className="w-full h-12 rounded-[12px] bg-[#F6F6F6] text-[#101010] font-bold text-sm inline-flex items-center justify-center gap-2 group-hover:bg-[#101010] group-hover:text-white luxury-transition cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#FCA400]" />
                  {doc.name} 원장님 진료 예약
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
