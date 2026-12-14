import { ArrowLeft, CalendarCheck, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, DOCTORS, IMAGES } from '../../data/clinicData';
import type { PageRoute } from '../../types/navigation';
import ClinicImage from '../ClinicImage';

interface BrandStoryPageProps {
  onNavigate: (route: PageRoute) => void;
}

const PRINCIPLES = [
  {
    num: '01',
    title: '정품·정량 실명제',
    desc: '모든 레이저 정품 팁과 스킨부스터 앰플은 고객 눈앞에서 직접 개봉하며 정품 인증 스티커와 시술 보증서를 제공합니다.',
  },
  {
    num: '02',
    title: 'AI 3D 정밀 진단 선행',
    desc: '감에 의존하는 상담이 아닌 3D 멀티스펙트럼 피부 분석 데이터를 근거로 진피층 두께와 색소 깊이를 정확히 파악합니다.',
  },
  {
    num: '03',
    title: '피부과 전문의 1:1 전담',
    desc: '상담 실장 중심의 공장형 시술을 배제하고, 피부과 전문의가 진단부터 디자인, 시술, 경과 확인까지 전담합니다.',
  },
  {
    num: '04',
    title: '프라이빗 1인 스위트 공간',
    desc: '동선이 겹치지 않는 프라이빗 1인 시술실과 회복 라운지에서 온전한 휴식과 품격 있는 케어를 경험할 수 있습니다.',
  },
];

export default function BrandStoryPage({ onNavigate }: BrandStoryPageProps) {
  return (
    <div className="pt-[72px] lg:pt-[110px]">
      {/* Hero */}
      <section className="relative bg-[#101010] text-white py-20 lg:py-32 overflow-hidden">
        <div className="section-container">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/65 hover:text-[#FCA400] mb-10 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            메인으로 돌아가기
          </button>

          <p className="font-sub-en text-sm tracking-[0.26em] text-[#FCA400] font-bold mb-5">
            BRAND PHILOSOPHY · SINCE {CLINIC_INFO.foundedYear}
          </p>
          <h1 className="section-title text-white mb-8">
            <span className="block">빠른 결과보다</span>
            <span className="block">
              <span className="text-[#FCA400]">바른 피부</span>를 만듭니다.
            </span>
          </h1>
          <p className="text-[18px] sm:text-[21px] text-white/75 max-w-3xl leading-[1.7]">
            미모최강피부과의원은 피부의 시간을 거스르는 방향을 넘어, 5년·10년
            뒤에도 건강하게 빛나는 피부를 설계하는 프리미엄 피부과입니다. AI 정밀
            진단 기술과 피부과 전문의 5인의 임상 통찰을 결합해 과하지 않은 본연의
            아름다움을 완성합니다.
          </p>
        </div>
      </section>

      {/* Architectural Image Split */}
      <section className="bg-[#101010] pb-20 lg:pb-32">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-[24px] overflow-hidden min-h-[340px] lg:min-h-[480px]">
              <ClinicImage
                src={IMAGES.heroInterior}
                alt="미모최강피부과 프라이빗 VIP 라운지"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 rounded-[24px] bg-[#181818] border border-white/12 p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <ShieldCheck className="w-8 h-8 text-[#FCA400] mb-6" />
                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-5">
                  강남 · 압구정 · 일산
                  <br />
                  동일한 하이엔드 진료 기준
                </h2>
                <p className="text-[15.5px] text-white/70 leading-[1.75]">
                  어느 지점에 내원하셔도 동일한 최신 레이저 장비, 정품·정량
                  프로토콜, 1인 프라이빗 시술 환경을 제공합니다. 모든 지점의
                  원장단이 정기 학술 컨퍼런스를 통해 임상 데이터를 공유하며 최상의
                  결과를 연구합니다.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'branches' })}
                className="mt-8 h-12 px-6 rounded-[12px] bg-[#FCA400] text-[#101010] font-bold text-sm hover:bg-white luxury-transition self-start cursor-pointer"
              >
                3개 지점 안내 보기
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Principles (White) */}
      <section className="bg-white text-[#101010] py-20 lg:py-32">
        <div className="section-container">
          <div className="mb-14">
            <p className="font-sub-en text-xs tracking-[0.24em] text-[#FCA400] font-bold mb-3">
              FOUR PROMISES
            </p>
            <h2 className="text-[clamp(30px,3.6vw,58px)] font-bold tracking-[-0.02em]">
              미모최강피부과가 지키는 4가지 원칙
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPLES.map((item) => (
              <div
                key={item.num}
                className="rounded-[24px] bg-[#F6F6F6] border border-[#E5E5E5] p-9"
              >
                <p className="font-display-en text-3xl text-[#FCA400] mb-4">
                  {item.num}
                </p>
                <h3 className="text-2xl font-bold text-[#101010] mb-3">
                  {item.title}
                </h3>
                <p className="text-[15.5px] text-[#555555] leading-[1.7]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Board-Certified Doctors Full List */}
      <section className="bg-[#F6F6F6] text-[#101010] py-20 lg:py-32">
        <div className="section-container">
          <div className="mb-14">
            <p className="font-sub-en text-xs tracking-[0.24em] text-[#FCA400] font-bold mb-3">
              MEDICAL TEAM
            </p>
            <h2 className="text-[clamp(30px,3.6vw,58px)] font-bold tracking-[-0.02em]">
              피부과 전문의 5인 소개
            </h2>
          </div>

          <div className="space-y-5">
            {DOCTORS.map((doc) => (
              <div
                key={doc.id}
                className="rounded-[24px] bg-white border border-[#E5E5E5] p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
              >
                <div className="lg:w-1/3">
                  <p className="text-xs font-bold text-[#FCA400] mb-2">
                    {doc.branch} · {doc.title}
                  </p>
                  <h3 className="text-3xl font-bold text-[#101010] mb-1">
                    {doc.name} 원장
                  </h3>
                  <p className="font-sub-en text-xs tracking-[0.2em] text-[#888888] mb-4">
                    {doc.accentCode}
                  </p>
                  <p className="text-sm font-bold text-[#101010]">
                    {doc.specialty}
                  </p>
                </div>

                <div className="lg:w-1/2">
                  <p className="text-[16px] font-medium text-[#222222] mb-4">
                    &ldquo;{doc.quote}&rdquo;
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#666666]">
                    {doc.credentials.map((c) => (
                      <li key={c}>· {c}</li>
                    ))}
                  </ul>
                </div>

                <div className="lg:w-auto shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'reservation',
                        preselectedBranch: doc.branch,
                      })
                    }
                    className="h-12 px-6 rounded-[12px] bg-[#101010] text-white font-bold text-sm inline-flex items-center gap-2 hover:bg-[#FCA400] hover:text-[#101010] luxury-transition cursor-pointer whitespace-nowrap"
                  >
                    <CalendarCheck className="w-4 h-4 text-[#FCA400]" />
                    상담 예약
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
