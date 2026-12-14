import { BRANCHES, CLINIC_INFO, CLINIC_SPECIALTIES } from '../data/clinicData';
import type { PageRoute } from '../types/navigation';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-black text-white border-t border-white/10 pb-[72px] md:pb-0">
      <div className="section-container py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand & Info */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="text-left cursor-pointer mb-5"
            >
              <p className="font-sub-en text-xs tracking-[0.26em] text-[#FCA400] mb-1.5">
                {CLINIC_INFO.brandEn}
              </p>
              <span className="text-2xl lg:text-3xl font-bold tracking-[-0.02em] text-white">
                {CLINIC_INFO.name}
              </span>
            </button>
            <p className="text-sm text-white/60 leading-[1.8] max-w-md mb-6">
              피부의 시간을 거스르는 방향, 결국 오래 함께 아름답기를 바라는
              마음으로 AI 정밀 진단과 피부과 전문의 1:1 책임 진료를 이어갑니다.
            </p>
            <div className="text-sm text-white/65 space-y-1 tabular-nums">
              <p>
                대표전화{' '}
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="text-[#FCA400] font-bold text-lg ml-1"
                >
                  {CLINIC_INFO.phone}
                </a>
              </p>
              <p>
                {CLINIC_INFO.hours.weekday} · {CLINIC_INFO.hours.saturday}
              </p>
              <p className="text-white/45">
                {CLINIC_INFO.hours.lunch} · {CLINIC_INFO.hours.closed}
              </p>
            </div>
          </div>

          {/* Specialties Mirror */}
          <div className="lg:col-span-3">
            <p className="font-sub-en text-xs tracking-[0.2em] text-[#FCA400] mb-4">
              CLINIC SPECIALTIES
            </p>
            <ul className="space-y-2.5 text-sm text-white/70">
              {CLINIC_SPECIALTIES.map((spec) => (
                <li key={spec.slug}>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'clinic', slug: spec.slug })
                    }
                    className="hover:text-[#FCA400] cursor-pointer"
                  >
                    {spec.krName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches & Support */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <p className="font-sub-en text-xs tracking-[0.2em] text-[#FCA400] mb-4">
                BRANCHES
              </p>
              <ul className="space-y-2.5 text-sm text-white/70">
                {BRANCHES.map((branch) => (
                  <li key={branch.id}>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'branches', branchId: branch.id })
                      }
                      className="hover:text-[#FCA400] cursor-pointer"
                    >
                      미모최강 {branch.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-sub-en text-xs tracking-[0.2em] text-[#FCA400] mb-4">
                QUICK MENU
              </p>
              <ul className="space-y-2.5 text-sm text-white/70">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'story' })}
                    className="hover:text-[#FCA400] cursor-pointer"
                  >
                    브랜드 스토리
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'pricing' })}
                    className="hover:text-[#FCA400] cursor-pointer"
                  >
                    비급여 시술 가격표
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'reservation' })}
                    className="hover:text-[#FCA400] cursor-pointer"
                  >
                    온라인 진료 예약
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'support' })}
                    className="hover:text-[#FCA400] cursor-pointer"
                  >
                    고객센터 · FAQ
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-white/45">
          <div className="space-y-1">
            <p>
              상호명: {CLINIC_INFO.name} | 대표자: {CLINIC_INFO.representative} |
              사업자등록번호: {CLINIC_INFO.businessNumber} | 개원연도:{' '}
              {CLINIC_INFO.foundedYear}
            </p>
            <p>
              모든 시술은 개인의 피부 상태에 따라 붓기, 멍, 붉은기 등 일시적
              부작용이 발생할 수 있으므로 피부과 전문의와 충분한 상담 후 진행하시기
              바랍니다.
            </p>
          </div>
          <p className="whitespace-nowrap">
            © {CLINIC_INFO.foundedYear} {CLINIC_INFO.brandEn}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
