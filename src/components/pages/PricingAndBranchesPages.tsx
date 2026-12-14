import { useState } from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  Car,
  Clock,
  MapPin,
  Phone,
  Train,
} from 'lucide-react';
import {
  BRANCHES,
  CLINIC_SPECIALTIES,
  IMAGES,
  PRICING_LIST,
} from '../../data/clinicData';
import type { ClinicSlug, PageRoute } from '../../types/navigation';
import ClinicImage from '../ClinicImage';

interface PricingPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const [filter, setFilter] = useState<'all' | ClinicSlug>('all');

  const items =
    filter === 'all'
      ? PRICING_LIST
      : PRICING_LIST.filter((p) => p.category === filter);

  return (
    <div className="pt-[72px] lg:pt-[110px]">
      {/* Dark Header */}
      <section className="bg-[#101010] text-white py-20 lg:py-28">
        <div className="section-container">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/65 hover:text-[#FCA400] mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            메인으로 돌아가기
          </button>
          <p className="font-sub-en text-xs tracking-[0.26em] text-[#FCA400] font-bold mb-4">
            TRANSPARENT FEE GUIDE
          </p>
          <h1 className="section-title text-white mb-5">
            투명한 정품·정량
            <br />
            시술 가격표
          </h1>
          <p className="text-[17px] text-white/65 max-w-2xl leading-relaxed">
            미모최강피부과는 강남·압구정·일산 전 지점 동일한 투명 정찰제로
            운영됩니다. 모든 시술 비용은 부가세(10%) 별도 기준이며, 1:1 진단 후
            개인 피부에 필요한 적정 샷수·용량만 정직하게 안내합니다.
          </p>
        </div>
      </section>

      {/* Pricing Table (White) */}
      <section className="bg-white text-[#101010] py-16 lg:py-24">
        <div className="section-container">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2.5 rounded-[10px] text-sm font-bold cursor-pointer luxury-transition ${
                filter === 'all'
                  ? 'bg-[#101010] text-[#FCA400]'
                  : 'bg-[#F6F6F6] text-[#555555] hover:text-[#101010]'
              }`}
            >
              전체 시술
            </button>
            {CLINIC_SPECIALTIES.map((spec) => (
              <button
                key={spec.slug}
                type="button"
                onClick={() => setFilter(spec.slug)}
                className={`px-4 py-2.5 rounded-[10px] text-sm font-bold cursor-pointer luxury-transition whitespace-nowrap ${
                  filter === spec.slug
                    ? 'bg-[#101010] text-[#FCA400]'
                    : 'bg-[#F6F6F6] text-[#555555] hover:text-[#101010]'
                }`}
              >
                {spec.gnbLabel}
              </button>
            ))}
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto rounded-[20px] border border-[#E5E5E5]">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-[#F6F6F6] border-b border-[#E5E5E5] text-xs font-bold text-[#666666]">
                  <th className="py-4 px-6">클리닉</th>
                  <th className="py-4 px-6">시술명 및 기준</th>
                  <th className="py-4 px-6 text-right">정상가</th>
                  <th className="py-4 px-6 text-right">혜택가 (VAT 별도)</th>
                  <th className="py-4 px-6">포함 안내</th>
                  <th className="py-4 px-6 text-right">예약</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEEEEE] text-[15px]">
                {items.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[#FAFAFA] transition-colors"
                  >
                    <td className="py-5 px-6 text-xs font-bold text-[#666666] whitespace-nowrap">
                      {item.categoryLabel}
                    </td>
                    <td className="py-5 px-6">
                      <p className="font-bold text-[#101010]">{item.name}</p>
                      <p className="text-xs text-[#777777] mt-0.5">
                        {item.spec}
                      </p>
                    </td>
                    <td className="py-5 px-6 text-right text-sm text-[#999999] line-through tabular-nums whitespace-nowrap">
                      {item.regularPrice}
                    </td>
                    <td className="py-5 px-6 text-right text-lg font-bold text-[#101010] tabular-nums whitespace-nowrap">
                      <span className="text-[#FCA400] mr-1">●</span>
                      {item.eventPrice}
                    </td>
                    <td className="py-5 px-6 text-xs font-medium text-[#555555] whitespace-nowrap">
                      {item.note}
                    </td>
                    <td className="py-5 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            page: 'reservation',
                            preselectedClinic: item.category,
                          })
                        }
                        className="px-4 py-2 rounded-[10px] bg-[#101010] text-white text-xs font-bold hover:bg-[#FCA400] hover:text-[#101010] luxury-transition cursor-pointer"
                      >
                        예약하기
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

interface BranchesPageProps {
  initialBranchId?: string;
  onNavigate: (route: PageRoute) => void;
}

export function BranchesPage({
  initialBranchId,
  onNavigate,
}: BranchesPageProps) {
  const [selectedId, setSelectedId] = useState(
    initialBranchId || BRANCHES[0].id
  );

  return (
    <div className="pt-[72px] lg:pt-[110px]">
      <section className="bg-[#101010] text-white py-20 lg:py-28">
        <div className="section-container">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/65 hover:text-[#FCA400] mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            메인으로 돌아가기
          </button>
          <p className="font-sub-en text-xs tracking-[0.26em] text-[#FCA400] font-bold mb-4">
            BRANCH NETWORK
          </p>
          <h1 className="section-title text-white mb-6">
            강남 · 압구정 · 일산
            <br />
            미모최강 지점안내
          </h1>
          <div className="flex flex-wrap gap-2.5">
            {BRANCHES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedId(b.id)}
                className={`px-6 h-12 rounded-[12px] text-sm font-bold cursor-pointer luxury-transition ${
                  selectedId === b.id
                    ? 'bg-[#FCA400] text-[#101010]'
                    : 'bg-white/10 text-white/80 hover:text-white'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F6F6] text-[#101010] py-16 lg:py-24">
        <div className="section-container space-y-8">
          {BRANCHES.map((branch) => {
            const highlighted = branch.id === selectedId;
            return (
              <article
                key={branch.id}
                className={`rounded-[28px] bg-white border p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch transition-all ${
                  highlighted
                    ? 'border-[#FCA400] shadow-xl'
                    : 'border-[#E5E5E5]'
                }`}
              >
                <div className="lg:col-span-5 rounded-[20px] overflow-hidden min-h-[260px]">
                  <ClinicImage
                    src={IMAGES.heroInterior}
                    alt={`미모최강피부과 ${branch.name}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#FCA400] mb-2">
                      <span className="font-sub-en tracking-[0.2em]">
                        {branch.enName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{branch.badge}</span>
                    </div>
                    <h2 className="text-3xl font-bold text-[#101010] mb-4">
                      미모최강피부과 {branch.name}
                    </h2>
                    <div className="space-y-2.5 text-[15px] text-[#444444] mb-6">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#FCA400] shrink-0 mt-1" />
                        <span className="font-semibold text-[#101010]">
                          {branch.address}
                        </span>
                      </p>
                      <p className="flex items-start gap-2.5">
                        <Train className="w-4 h-4 text-[#FCA400] shrink-0 mt-1" />
                        <span>{branch.subway}</span>
                      </p>
                      <p className="flex items-start gap-2.5">
                        <Car className="w-4 h-4 text-[#FCA400] shrink-0 mt-1" />
                        <span>{branch.parking}</span>
                      </p>
                      <p className="flex items-start gap-2.5 tabular-nums">
                        <Clock className="w-4 h-4 text-[#FCA400] shrink-0 mt-1" />
                        <span>
                          {branch.hoursWeekday} / {branch.hoursSaturday} (
                          {branch.hoursLunch}, {branch.closedDays})
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-6 border-t border-[#EEEEEE]">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          page: 'reservation',
                          preselectedBranch: branch.name,
                        })
                      }
                      className="h-12 px-6 rounded-[12px] bg-[#101010] text-white font-bold text-sm inline-flex items-center gap-2 hover:bg-[#FCA400] hover:text-[#101010] luxury-transition cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4 text-[#FCA400]" />
                      {branch.name} 온라인 예약
                    </button>
                    <a
                      href={`tel:${branch.phone}`}
                      className="h-12 px-6 rounded-[12px] bg-[#F6F6F6] text-[#101010] font-bold text-sm tabular-nums inline-flex items-center gap-2 hover:bg-[#101010] hover:text-white luxury-transition"
                    >
                      <Phone className="w-4 h-4 text-[#FCA400]" />
                      {branch.phone}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
