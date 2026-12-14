import { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Car,
  Train,
  CalendarCheck,
  ArrowUpRight,
} from 'lucide-react';
import {
  BRANCHES,
  IMAGES,
  PATIENT_REVIEWS,
} from '../../data/clinicData';
import type { PageRoute } from '../../types/navigation';
import ClinicImage from '../ClinicImage';

interface ReviewsAndBranchesSectionProps {
  onNavigate: (route: PageRoute) => void;
}

const REVIEW_CATEGORIES = [
  '전체',
  '리프팅',
  '스킨부스터·재생',
  '색소·미백',
  '여드름·흉터',
  '보톡스·필러',
  '레이저 제모·바디',
];

export default function ReviewsAndBranchesSection({
  onNavigate,
}: ReviewsAndBranchesSectionProps) {
  const [reviewFilter, setReviewFilter] = useState('전체');
  const [activeBranchId, setActiveBranchId] = useState(BRANCHES[0].id);

  const visibleReviews =
    reviewFilter === '전체'
      ? PATIENT_REVIEWS
      : PATIENT_REVIEWS.filter((r) => r.category === reviewFilter);

  const activeBranch =
    BRANCHES.find((b) => b.id === activeBranchId) || BRANCHES[0];

  return (
    <>
      {/* S7. Soft Lavender (#E4E5F1) — Real Patient Reviews */}
      <section
        id="reviews-section"
        aria-label="고객 리얼 후기"
        className="bg-[#E4E5F1] text-[#101010] section-py"
      >
        <div className="section-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
            <div>
              <p className="font-sub-en text-xs sm:text-sm tracking-[0.26em] text-[#101010]/60 font-bold mb-4 reveal-up">
                VERIFIED PATIENT STORIES
              </p>
              <h2 className="section-title text-[#101010] split-reveal">
                <span className="block">직접 경험한 변화,</span>
                <span className="block">고객이 남긴 진심의 기록</span>
              </h2>
            </div>

            <p className="text-[17px] sm:text-[19px] font-medium text-[#3B3D4B] leading-[1.6] max-w-[440px] lg:text-right reveal-up">
              강남·압구정·일산 지점에 실제 내원해 주신 고객님들의 정직한 경과와
              만족의 기록을 확인하세요.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="진료분야별 후기 필터"
            className="flex flex-wrap items-center gap-2 mb-10 reveal-up"
          >
            {REVIEW_CATEGORIES.map((cat) => {
              const active = reviewFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setReviewFilter(cat)}
                  className={`px-4 py-2.5 rounded-[12px] text-sm font-bold luxury-transition cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#101010] text-[#FCA400]'
                      : 'bg-white/75 text-[#333333] hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-[24px] bg-white p-8 flex flex-col justify-between border border-black/[0.06] hover:-translate-y-1 luxury-transition reveal-up"
              >
                <div>
                  {/* Clean Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#666666] mb-4">
                    <span className="text-[#101010] font-bold">
                      {review.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{review.branch}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{review.date}</span>
                  </div>

                  <h3 className="text-[21px] font-bold text-[#101010] leading-[1.35] tracking-[-0.02em] mb-4">
                    &ldquo;{review.headline}&rdquo;
                  </h3>

                  <p className="text-[15px] text-[#4A4A4A] leading-[1.7] mb-7">
                    {review.content}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#EEEEEE] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#101010]">
                      {review.author}{' '}
                      <span className="font-normal text-[#777777]">
                        ({review.ageGroup})
                      </span>
                    </p>
                    <p className="text-xs text-[#777777] mt-0.5">
                      {review.treatment}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#FCA400] whitespace-nowrap">
                    {review.visitCount}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* S8. Dark (#101010) — Branches & Location */}
      <section
        id="branches-section"
        aria-label="지점안내 및 오시는 길"
        className="bg-[#101010] text-white section-py"
      >
        <div className="section-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <p className="font-sub-en text-xs sm:text-sm tracking-[0.26em] text-[#FCA400] mb-4 reveal-up">
                NETWORK LOCATIONS
              </p>
              <h2 className="section-title text-white split-reveal">
                <span className="block">가까운 곳에서 만나는</span>
                <span className="block">
                  미모최강 <span className="text-[#FCA400]">3개 지점</span>
                </span>
              </h2>
            </div>

            {/* Branch Switcher */}
            <div
              role="tablist"
              aria-label="지점 선택"
              className="inline-flex items-center gap-2 self-start lg:self-end reveal-up"
            >
              {BRANCHES.map((b) => {
                const active = b.id === activeBranch.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveBranchId(b.id)}
                    className={`px-6 h-12 rounded-[12px] text-[15px] font-bold luxury-transition cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#FCA400] text-[#101010]'
                        : 'bg-white/[0.06] text-white/75 border border-white/12 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Balanced Split (items-stretch) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch reveal-up">
            {/* Left Architectural Visual */}
            <div className="lg:col-span-6 relative rounded-[24px] overflow-hidden min-h-[340px] lg:min-h-[500px] bg-[#181818]">
              <ClinicImage
                src={IMAGES.heroInterior}
                alt={`미모최강피부과 ${activeBranch.name} 프라이빗 공간`}
                className="w-full h-full object-cover lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7">
                <p className="font-sub-en text-xs tracking-[0.22em] text-[#FCA400] mb-2">
                  {activeBranch.enName}
                </p>
                <h3 className="text-3xl font-bold text-white mb-2">
                  미모최강피부과 {activeBranch.name}
                </h3>
                <p className="text-sm text-white/70">
                  {activeBranch.badge} · {activeBranch.coordinatesText}
                </p>
              </div>
            </div>

            {/* Right Structured Clinic Info */}
            <div className="lg:col-span-6 rounded-[24px] bg-[#171717] border border-white/12 p-8 lg:p-11 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="pb-6 border-b border-white/10">
                  <p className="text-xs font-sub-en tracking-[0.2em] text-[#FCA400] mb-2">
                    ADDRESS & ACCESS
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-white leading-snug mb-3">
                    {activeBranch.address}
                  </p>
                  <div className="space-y-2 text-sm text-white/70">
                    <p className="flex items-center gap-2.5">
                      <Train className="w-4 h-4 text-[#FCA400] shrink-0" />
                      <span>{activeBranch.subway}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Car className="w-4 h-4 text-[#FCA400] shrink-0" />
                      <span>{activeBranch.parking}</span>
                    </p>
                  </div>
                </div>

                <div className="pb-6 border-b border-white/10">
                  <p className="text-xs font-sub-en tracking-[0.2em] text-[#FCA400] mb-3">
                    CLINIC HOURS
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm tabular-nums">
                    <div className="flex items-center gap-2 text-white/90">
                      <Clock className="w-4 h-4 text-[#FCA400] shrink-0" />
                      <span>{activeBranch.hoursWeekday}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                      <Clock className="w-4 h-4 text-[#FCA400] shrink-0" />
                      <span>{activeBranch.hoursSaturday}</span>
                    </div>
                    <div className="text-white/60 pl-6">
                      {activeBranch.hoursLunch}
                    </div>
                    <div className="text-[#FCA400] font-semibold pl-6">
                      {activeBranch.closedDays}
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-sub-en tracking-[0.2em] text-[#FCA400] mb-3">
                    SIGNATURE FACILITY
                  </p>
                  <ul className="space-y-1.5 text-sm text-white/75">
                    {activeBranch.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#FCA400] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-8 mt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'reservation',
                      preselectedBranch: activeBranch.name,
                    })
                  }
                  className="flex-1 h-13 rounded-[12px] bg-[#FCA400] text-[#101010] font-bold text-[15px] inline-flex items-center justify-center gap-2 hover:bg-white luxury-transition cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  {activeBranch.name} 온라인 예약
                </button>
                <a
                  href={`tel:${activeBranch.phone}`}
                  className="h-13 px-6 rounded-[12px] border border-white/20 text-white font-bold text-[15px] tabular-nums inline-flex items-center justify-center gap-2 hover:border-[#FCA400] hover:text-[#FCA400] luxury-transition whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#FCA400]" />
                  {activeBranch.phone}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'branches', branchId: activeBranch.id })
                  }
                  className="h-13 px-5 rounded-[12px] bg-white/[0.06] text-white/85 font-semibold text-sm inline-flex items-center justify-center gap-1 hover:text-[#FCA400] luxury-transition cursor-pointer whitespace-nowrap"
                >
                  상세 안내
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
