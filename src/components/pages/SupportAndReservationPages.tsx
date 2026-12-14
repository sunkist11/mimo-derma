import { useState } from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  BRANCHES,
  CLINIC_INFO,
  CLINIC_SPECIALTIES,
} from '../../data/clinicData';
import type {
  ClinicSlug,
  PageRoute,
  ReservationRecord,
} from '../../types/navigation';

interface SupportPageProps {
  onNavigate: (route: PageRoute) => void;
  onScrollToAi: () => void;
}

const NOTICES = [
  {
    date: '2026.12.01',
    title: '[공지] 겨울철 피부 장벽 집중 재생 프로그램 및 AI 3D 초진 진단 안내',
  },
  {
    date: '2026.11.15',
    title: '[안내] 강남·압구정·일산 전 지점 울쎄라 프라임 정품 팁 실명제 도입',
  },
  {
    date: '2026.10.28',
    title: '[휴진] 일요일 및 법정 공휴일 휴진 / 토요일 10:00~16:00 정상 진료 안내',
  },
];

const SUPPORT_FAQS = [
  {
    q: '초진 방문 시 AI 3D 피부 진단을 받을 수 있나요?',
    a: '네, 강남점·압구정점·일산점 전 지점에서 초진 상담 시 3D 멀티스펙트럼 피부 분석을 진행한 뒤 피부과 전문의가 1:1로 맞춤 시술을 설계해 드립니다.',
  },
  {
    q: '당일 상담 후 바로 시술까지 가능한가요?',
    a: '온라인 예약 시 희망 시술 분야를 남겨주시면 상담 후 당일 시술까지 원스톱으로 진행하실 수 있도록 충분한 진료 시간을 배정해 드립니다.',
  },
  {
    q: '주차 지원이 가능한가요?',
    a: '강남점·압구정점은 2시간 무료 주차(강남점 발렛 지원), 일산점은 건물 대형 주차장 3시간 무료 주차를 지원해 드립니다.',
  },
  {
    q: '예약 변경이나 취소는 어떻게 하나요?',
    a: '내원 하루 전까지 대표전화(02-000-0000) 또는 카카오톡 1:1 상담을 통해 간편하게 일정을 변경하실 수 있습니다.',
  },
];

export function SupportPage({ onNavigate, onScrollToAi }: SupportPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
            CONCIERGE & SUPPORT
          </p>
          <h1 className="section-title text-white mb-6">고객센터</h1>
          <p className="text-[18px] text-white/70 max-w-2xl">
            진료 예약, 시술 전후 주의사항, 비급여 비용 등 궁금한 점을 신속하게
            안내해 드립니다.
          </p>
        </div>
      </section>

      <section className="bg-white text-[#101010] py-16 lg:py-24">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Notices & FAQ */}
          <div className="lg:col-span-8 space-y-14">
            <div>
              <h2 className="text-2xl font-bold mb-5">공지사항</h2>
              <div className="border-t border-[#101010] divide-y divide-[#E5E5E5]">
                {NOTICES.map((notice) => (
                  <div
                    key={notice.title}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <p className="font-semibold text-[15.5px] text-[#101010]">
                      {notice.title}
                    </p>
                    <span className="text-xs text-[#777777] tabular-nums shrink-0">
                      {notice.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-5">자주 묻는 질문</h2>
              <div className="space-y-3">
                {SUPPORT_FAQS.map((item, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="rounded-[16px] bg-[#F6F6F6] border border-[#E5E5E5] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : idx)}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-bold text-[15.5px] cursor-pointer"
                      >
                        <span>Q. {item.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#FCA400] shrink-0 transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="px-6 pb-5 pt-2 text-[15px] text-[#555555] leading-[1.7] bg-white border-t border-[#EEEEEE]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Direct Help Card */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-[24px] bg-[#101010] text-white p-8">
              <p className="font-sub-en text-xs tracking-[0.2em] text-[#FCA400] mb-2">
                DIRECT CALL
              </p>
              <p className="text-3xl font-bold tabular-nums text-white mb-4">
                {CLINIC_INFO.phone}
              </p>
              <div className="text-sm text-white/70 space-y-1 mb-7 tabular-nums">
                <p>{CLINIC_INFO.hours.weekday}</p>
                <p>{CLINIC_INFO.hours.saturday}</p>
                <p className="text-white/50">
                  {CLINIC_INFO.hours.lunch} · {CLINIC_INFO.hours.closed}
                </p>
              </div>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'reservation' })}
                  className="w-full h-12 rounded-[12px] bg-[#FCA400] text-[#101010] font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-white luxury-transition cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  온라인 진료 예약
                </button>
                <button
                  type="button"
                  onClick={onScrollToAi}
                  className="w-full h-12 rounded-[12px] border border-white/20 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 hover:border-[#FCA400] hover:text-[#FCA400] luxury-transition cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#FCA400]" />
                  AI 피부 고민 먼저 물어보기
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ReservationPageProps {
  preselectedClinic?: ClinicSlug;
  preselectedBranch?: string;
  onSaveReservation: (record: ReservationRecord) => void;
  onNavigate: (route: PageRoute) => void;
}

const TIME_SLOTS = [
  '10:30',
  '11:30',
  '14:00',
  '15:30',
  '17:00',
  '18:30',
];

export function ReservationPage({
  preselectedClinic,
  preselectedBranch,
  onSaveReservation,
  onNavigate,
}: ReservationPageProps) {
  const [branch, setBranch] = useState(preselectedBranch || '강남점');
  const [clinicSlug, setClinicSlug] = useState<ClinicSlug>(
    preselectedClinic || 'lifting'
  );
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('14:00');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [memo, setMemo] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('성함을 2자 이상 정확히 입력해 주세요.');
      return;
    }

    const digits = phone.replace(/[^0-9]/g, '');
    if (digits.length < 10 || digits.length > 11) {
      setErrorMsg('연락처는 숫자 10~11자리(예: 010-1234-5678)로 입력해 주세요.');
      return;
    }

    if (!date) {
      setErrorMsg('희망 진료 날짜를 선택해 주세요.');
      return;
    }

    if (!agreed) {
      setErrorMsg('개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }

    const selectedClinicObj =
      CLINIC_SPECIALTIES.find((c) => c.slug === clinicSlug) ||
      CLINIC_SPECIALTIES[0];

    const record: ReservationRecord = {
      id: `MM-${Math.floor(100000 + Math.random() * 900000)}`,
      name: name.trim(),
      phone: phone.trim(),
      branch,
      clinicName: selectedClinicObj.krName,
      date,
      time,
      memo: memo.trim(),
      createdAt: new Date().toISOString(),
    };

    onSaveReservation(record);
    setConfirmed(record);
  };

  return (
    <div className="pt-[72px] lg:pt-[110px]">
      <section className="bg-[#101010] text-white py-20 lg:py-24">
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
            ONLINE RESERVATION
          </p>
          <h1 className="section-title text-white mb-5">온라인 진료 예약</h1>
          <p className="text-[17px] text-white/70 max-w-2xl">
            원하시는 지점과 진료분야, 일정을 선택해 주시면 전담 컨시어지가 예약
            확정 안내를 드립니다.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F6F6] text-[#101010] py-16 lg:py-24">
        <div className="section-container max-w-4xl">
          {confirmed ? (
            <div className="rounded-[28px] bg-white border border-[#E5E5E5] p-8 sm:p-12 text-center shadow-sm">
              <CheckCircle2 className="w-14 h-14 text-[#FCA400] mx-auto mb-5" />
              <p className="font-sub-en text-xs tracking-[0.22em] text-[#FCA400] font-bold mb-2">
                RESERVATION RECEIVED
              </p>
              <h2 className="text-3xl font-bold text-[#101010] mb-3">
                온라인 예약 신청이 완료되었습니다
              </h2>
              <p className="text-[15.5px] text-[#666666] mb-8">
                상단 로그인(예약 조회) 아이콘에서 연락처로 언제든 예약 내역을
                다시 확인하실 수 있습니다.
              </p>

              <div className="max-w-md mx-auto rounded-[20px] bg-[#F6F6F6] p-6 text-left space-y-2.5 text-sm mb-8 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#777777]">접수번호</span>
                  <span className="font-bold text-[#FCA400]">
                    {confirmed.id}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777777]">선택 지점</span>
                  <span className="font-bold text-[#101010]">
                    미모최강 {confirmed.branch}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777777]">진료분야</span>
                  <span className="font-bold text-[#101010]">
                    {confirmed.clinicName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777777]">희망 일정</span>
                  <span className="font-bold text-[#101010]">
                    {confirmed.date} · {confirmed.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777777]">예약자</span>
                  <span className="font-bold text-[#101010]">
                    {confirmed.name} ({confirmed.phone})
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="h-12 px-7 rounded-[12px] bg-[#101010] text-white font-bold text-sm hover:bg-[#FCA400] hover:text-[#101010] luxury-transition cursor-pointer"
                >
                  메인으로 이동
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmed(null)}
                  className="h-12 px-6 rounded-[12px] bg-[#F6F6F6] text-[#101010] font-semibold text-sm hover:bg-[#E8E8E8] cursor-pointer"
                >
                  추가 예약 신청
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] bg-white border border-[#E5E5E5] p-7 sm:p-11 space-y-8"
            >
              {/* 1. Branch */}
              <div>
                <label className="block text-sm font-bold text-[#101010] mb-3">
                  01. 방문 지점 선택
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {BRANCHES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBranch(b.name)}
                      className={`h-12 rounded-[10px] text-sm font-bold border cursor-pointer luxury-transition ${
                        branch === b.name
                          ? 'bg-[#101010] text-[#FCA400] border-[#101010]'
                          : 'bg-[#F6F6F6] text-[#444444] border-transparent hover:border-[#DDDDDD]'
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Specialty */}
              <div>
                <label className="block text-sm font-bold text-[#101010] mb-3">
                  02. 희망 진료분야
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {CLINIC_SPECIALTIES.map((spec) => (
                    <button
                      key={spec.slug}
                      type="button"
                      onClick={() => setClinicSlug(spec.slug)}
                      className={`h-12 px-3 rounded-[10px] text-sm font-bold border cursor-pointer luxury-transition whitespace-nowrap truncate ${
                        clinicSlug === spec.slug
                          ? 'bg-[#FCA400] text-[#101010] border-[#FCA400]'
                          : 'bg-[#F6F6F6] text-[#444444] border-transparent hover:border-[#DDDDDD]'
                      }`}
                    >
                      {spec.krName}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-sm font-bold text-[#101010] mb-2.5"
                  >
                    03. 희망 날짜
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-12 px-4 rounded-[10px] bg-[#F6F6F6] border border-[#DDDDDD] text-sm font-medium focus:outline-none focus:border-[#FCA400] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#101010] mb-2.5">
                    04. 희망 시간 (점심 13:00~14:00 제외)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`h-11 rounded-[10px] text-sm font-bold tabular-nums cursor-pointer luxury-transition ${
                          time === slot
                            ? 'bg-[#101010] text-[#FCA400]'
                            : 'bg-[#F6F6F6] text-[#444444] hover:bg-[#EAEAEA]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4. Patient Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-sm font-bold text-[#101010] mb-2.5"
                  >
                    성함 <span className="text-[#FCA400]">*</span>
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동"
                    className="w-full h-12 px-4 rounded-[10px] bg-[#F6F6F6] border border-[#DDDDDD] text-sm focus:outline-none focus:border-[#FCA400]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-sm font-bold text-[#101010] mb-2.5"
                  >
                    연락처 <span className="text-[#FCA400]">*</span>
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010-0000-0000"
                    className="w-full h-12 px-4 rounded-[10px] bg-[#F6F6F6] border border-[#DDDDDD] text-sm tabular-nums focus:outline-none focus:border-[#FCA400]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-memo"
                  className="block text-sm font-bold text-[#101010] mb-2.5"
                >
                  피부 고민 또는 요청사항 (선택)
                </label>
                <textarea
                  id="res-memo"
                  rows={3}
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder="현재 고민 중인 피부 부위나 원하시는 시술, 상담 요청사항을 편하게 적어주세요."
                  className="w-full p-4 rounded-[10px] bg-[#F6F6F6] border border-[#DDDDDD] text-sm focus:outline-none focus:border-[#FCA400] resize-none"
                />
              </div>

              {/* Privacy Consent */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#FCA400]"
                />
                <span className="text-xs text-[#666666] leading-relaxed">
                  [필수] 진료 예약 확인 및 상담 안내를 위한 개인정보(성함, 연락처,
                  예약 희망 내용) 수집 및 이용에 동의합니다.
                </span>
              </label>

              {errorMsg && (
                <p className="text-sm font-semibold text-red-600 bg-red-50 border border-red-200 rounded-[10px] px-4 py-3">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#EEEEEE]">
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#444444] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FCA400]" />
                  전화 문의: {CLINIC_INFO.phone}
                </a>
                <button
                  type="submit"
                  className="w-full sm:w-auto h-13 px-10 rounded-[12px] bg-[#FCA400] text-[#101010] font-bold text-base hover:bg-[#101010] hover:text-white luxury-transition cursor-pointer"
                >
                  온라인 예약 접수하기
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
