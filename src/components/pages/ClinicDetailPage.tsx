import { useState } from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Sparkles,
} from 'lucide-react';
import { CLINIC_SPECIALTIES } from '../../data/clinicData';
import type { ClinicSlug, PageRoute } from '../../types/navigation';
import ClinicImage from '../ClinicImage';

interface ClinicDetailPageProps {
  slug: ClinicSlug;
  onNavigate: (route: PageRoute) => void;
}

export default function ClinicDetailPage({
  slug,
  onNavigate,
}: ClinicDetailPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const clinic =
    CLINIC_SPECIALTIES.find((c) => c.slug === slug) || CLINIC_SPECIALTIES[0];

  return (
    <div className="pt-[72px] lg:pt-[110px]">
      {/* Subpage Dark Full-Bleed Hero */}
      <section className="relative bg-[#101010] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ClinicImage
            src={clinic.image}
            alt={clinic.krName}
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-black/50" />
        </div>

        <div className="relative z-10 section-container py-20 lg:py-28">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-[#FCA400] mb-10 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            메인으로 돌아가기
          </button>

          <p className="font-sub-en text-sm tracking-[0.26em] text-[#FCA400] font-bold mb-4">
            {clinic.enName.toUpperCase()}
          </p>
          <h1 className="section-title text-white mb-6 max-w-4xl">
            {clinic.krName}
          </h1>
          <p className="text-[19px] sm:text-[23px] font-medium text-white/90 max-w-2xl leading-[1.55] mb-4">
            {clinic.oneLiner}
          </p>
          <p className="text-[15.5px] sm:text-[17px] text-white/65 max-w-2xl leading-[1.7] mb-10">
            {clinic.heroSummary}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  page: 'reservation',
                  preselectedClinic: clinic.slug,
                })
              }
              className="h-13 px-7 rounded-[12px] bg-[#FCA400] text-[#101010] font-bold text-[15px] inline-flex items-center gap-2 hover:bg-white luxury-transition cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              {clinic.krName} 1:1 상담 예약
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'pricing' })}
              className="h-13 px-6 rounded-[12px] border border-white/25 text-white font-semibold text-[15px] hover:border-[#FCA400] hover:text-[#FCA400] luxury-transition cursor-pointer"
            >
              시술 가격표 확인
            </button>
          </div>
        </div>

        {/* Clinic Switcher Strip */}
        <div className="relative z-10 border-t border-white/10 bg-black/45 backdrop-blur-md">
          <div className="section-container py-4 flex items-center gap-2 overflow-x-auto">
            {CLINIC_SPECIALTIES.map((item) => {
              const active = item.slug === clinic.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'clinic', slug: item.slug })
                  }
                  className={`px-4 py-2 rounded-[10px] text-sm font-bold whitespace-nowrap shrink-0 luxury-transition cursor-pointer ${
                    active
                      ? 'bg-[#FCA400] text-[#101010]'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.krName}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Representative Programs (White Section) */}
      <section className="bg-white text-[#101010] py-20 lg:py-32">
        <div className="section-container">
          <div className="mb-14">
            <p className="font-sub-en text-xs tracking-[0.24em] text-[#FCA400] font-bold mb-3">
              SIGNATURE PROGRAMS
            </p>
            <h2 className="text-[clamp(30px,3.2vw,52px)] font-bold tracking-[-0.02em] leading-[1.2]">
              대표 시술 프로그램
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
            {clinic.programs.map((prog, idx) => (
              <div
                key={prog.name}
                className="rounded-[24px] bg-[#F6F6F6] border border-[#E5E5E5] p-8 flex flex-col justify-between hover:border-[#FCA400] luxury-transition"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-4">
                    <span className="font-display-en text-[#FCA400]">
                      0{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#666666]">
                      <Clock className="w-3.5 h-3.5 text-[#FCA400]" />
                      {prog.duration}
                    </span>
                  </div>
                  <p className="font-sub-en text-xs tracking-[0.16em] text-[#777777] mb-1">
                    {prog.enName}
                  </p>
                  <h3 className="text-2xl font-bold text-[#101010] mb-4">
                    {prog.name}
                  </h3>
                  <p className="text-[15px] text-[#444444] leading-[1.7] mb-6">
                    {prog.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E0E0E0] text-xs font-semibold text-[#555555]">
                  <span className="text-[#101010] font-bold mr-2">추천 대상</span>
                  {prog.recommendedFor}
                </div>
              </div>
            ))}
          </div>

          {/* Target Audience */}
          <div className="rounded-[28px] bg-[#101010] text-white p-8 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="font-sub-en text-xs tracking-[0.24em] text-[#FCA400] mb-3">
                RECOMMENDED FOR
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                이런 고민이 있다면
                <br />
                {clinic.krName}을 추천합니다
              </h3>
            </div>
            <div className="lg:col-span-7 space-y-4">
              {clinic.targetList.map((target) => (
                <div
                  key={target}
                  className="flex items-start gap-3.5 pb-4 border-b border-white/10 last:border-b-0 last:pb-0"
                >
                  <span className="w-6 h-6 rounded-full bg-[#FCA400] text-[#101010] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                  <p className="text-[16px] text-white/90 leading-relaxed">
                    {target}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Clinical Process & FAQ (Light Gray #F6F6F6) */}
      <section className="bg-[#F6F6F6] text-[#101010] py-20 lg:py-32">
        <div className="section-container">
          <div className="mb-12">
            <p className="font-sub-en text-xs tracking-[0.24em] text-[#FCA400] font-bold mb-3">
              CLINICAL PROCESS
            </p>
            <h2 className="text-[clamp(28px,3vw,48px)] font-bold tracking-[-0.02em]">
              미모최강 4단계 정밀 시술 프로세스
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {clinic.process.map((step) => (
              <div
                key={step.step}
                className="rounded-[20px] bg-white border border-[#E5E5E5] p-7"
              >
                <p className="font-display-en text-3xl text-[#FCA400] mb-4">
                  {step.step}
                </p>
                <h3 className="text-lg font-bold text-[#101010] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-4xl">
            <h3 className="text-2xl font-bold mb-6">자주 묻는 질문</h3>
            <div className="space-y-3">
              {clinic.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-[16px] bg-white border border-[#E5E5E5] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-bold text-[16px] text-[#101010] cursor-pointer"
                    >
                      <span>Q. {faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#FCA400] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-[15px] text-[#555555] leading-[1.7] border-t border-[#F0F0F0] pt-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Conversion Strip */}
          <div className="mt-16 pt-12 border-t border-[#DDDDDD] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-xl font-bold text-[#101010] mb-1">
                내 피부에 맞는 정확한 시술 설계가 궁금하신가요?
              </p>
              <p className="text-sm text-[#666666]">
                강남점 · 압구정점 · 일산점 피부과 전문의가 3D 진단 후 1:1로
                안내해 드립니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'reservation',
                    preselectedClinic: clinic.slug,
                  })
                }
                className="h-12 px-6 rounded-[12px] bg-[#101010] text-white font-bold text-sm hover:bg-[#FCA400] hover:text-[#101010] inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#FCA400]" />
                온라인 예약하기
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
