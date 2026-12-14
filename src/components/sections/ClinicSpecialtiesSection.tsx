import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CLINIC_SPECIALTIES } from '../../data/clinicData';
import type { ClinicSlug, PageRoute } from '../../types/navigation';
import ClinicImage from '../ClinicImage';

interface ClinicSpecialtiesSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export default function ClinicSpecialtiesSection({
  onNavigate,
}: ClinicSpecialtiesSectionProps) {
  const [hoveredSlug, setHoveredSlug] = useState<ClinicSlug | null>('lifting');

  return (
    <section
      id="specialties-section"
      aria-label="미모최강피부과의 진료분야"
      className="bg-[#101010] text-white section-py border-t border-white/10"
    >
      <div className="section-container">
        {/* Section Header: Giant 2-line title + bottom-right subcopy */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-20">
          <div>
            <p className="font-sub-en text-xs sm:text-sm tracking-[0.26em] text-[#FCA400] mb-4 reveal-up">
              MEDICAL SPECIALTIES
            </p>
            <h2 className="section-title text-white split-reveal">
              <span className="block">차원이 다른 실력,</span>
              <span className="block">
                <span className="text-[#FCA400]">미모최강</span>의 진료분야
              </span>
            </h2>
          </div>

          <p className="text-[17px] sm:text-[20px] lg:text-[21px] font-medium text-white/65 leading-[1.6] max-w-[460px] lg:text-right reveal-up">
            풍부한 임상 경험과 첨단 장비, 1:1 맞춤 진료 시스템을 기반으로 최적의
            결과를 제공합니다.
          </p>
        </div>

        {/* 6 Vertical Expanding Cards in a Single Desktop Row */}
        <div
          className="flex flex-col lg:flex-row gap-4 lg:h-[610px] xl:h-[660px] reveal-up"
          onMouseLeave={() => setHoveredSlug('lifting')}
        >
          {CLINIC_SPECIALTIES.map((clinic, idx) => {
            const isExpanded = hoveredSlug === clinic.slug;

            return (
              <article
                key={clinic.slug}
                onMouseEnter={() => setHoveredSlug(clinic.slug)}
                onClick={() =>
                  onNavigate({ page: 'clinic', slug: clinic.slug })
                }
                className={`group relative rounded-[16px] overflow-hidden cursor-pointer bg-[#1A1A1A] min-h-[260px] sm:min-h-[300px] lg:min-h-0 transition-[flex-grow,flex-basis] duration-[450ms] ease-[cubic-bezier(0.63,0.04,0.53,1)] ${
                  isExpanded
                    ? 'lg:flex-[2.45]'
                    : 'lg:flex-[1]'
                }`}
              >
                <ClinicImage
                  src={clinic.image}
                  alt={`${clinic.krName} - ${clinic.enName}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.63,0.04,0.53,1)] ${
                    isExpanded ? 'scale-105' : 'scale-100'
                  }`}
                />

                {/* Gradient Scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-400 ${
                    isExpanded
                      ? 'bg-gradient-to-t from-black/90 via-black/45 to-black/15'
                      : 'bg-gradient-to-t from-black/85 via-black/40 to-black/30'
                  }`}
                />

                {/* Top Index */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                  <span className="font-display-en text-xs tracking-[0.2em] text-white/65 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full border flex items-center justify-center luxury-transition ${
                      isExpanded
                        ? 'bg-[#FCA400] border-[#FCA400] text-[#101010]'
                        : 'border-white/25 text-white/70'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7 z-10 flex flex-col justify-end">
                  <p
                    className={`font-sub-en text-xs sm:text-sm tracking-[0.18em] text-[#FCA400] font-bold mb-1.5 transition-all duration-400 ${
                      isExpanded
                        ? 'opacity-100 translate-y-0'
                        : 'lg:opacity-75 lg:translate-y-0'
                    }`}
                  >
                    {clinic.shortEn}
                  </p>

                  <h3 className="text-[24px] xl:text-[28px] font-bold text-white tracking-[-0.02em] leading-tight whitespace-nowrap">
                    {clinic.krName}
                  </h3>

                  {/* Expanded Detail Reveal */}
                  <div
                    className={`overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.63,0.04,0.53,1)] ${
                      isExpanded
                        ? 'max-h-48 opacity-100 mt-3.5'
                        : 'max-h-40 opacity-100 mt-3 lg:max-h-0 lg:opacity-0 lg:mt-0'
                    }`}
                  >
                    <p className="text-[14.5px] sm:text-[15.5px] text-white/80 leading-[1.6] mb-5 max-w-md">
                      {clinic.oneLiner}
                    </p>
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] bg-[#FCA400] text-[#101010] text-sm font-bold group-hover:bg-white luxury-transition whitespace-nowrap">
                      자세히 보기
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
