import { useState } from 'react';
import {
  X,
  ArrowUpRight,
  Phone,
  MessageCircle,
  CheckCircle2,
  Calendar,
  MapPin,
} from 'lucide-react';
import { BRANCHES, CLINIC_INFO, CLINIC_SPECIALTIES } from '../data/clinicData';
import type { PageRoute, ReservationRecord } from '../types/navigation';

interface AllMenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function AllMenuOverlay({
  open,
  onClose,
  onNavigate,
}: AllMenuOverlayProps) {
  if (!open) return null;

  const go = (route: PageRoute) => {
    onClose();
    onNavigate(route);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="전체 메뉴"
      className="fixed inset-0 z-[70] bg-[#101010] text-white overflow-y-auto"
    >
      <div className="section-container py-8 lg:py-12 min-h-screen flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/15 pb-6">
          <div>
            <p className="font-sub-en text-xs tracking-[0.22em] text-[#FCA400]">
              {CLINIC_INFO.brandEn}
            </p>
            <h2 className="text-2xl font-bold mt-1">{CLINIC_INFO.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:border-[#FCA400] hover:text-[#FCA400] luxury-transition cursor-pointer"
            aria-label="전체 메뉴 닫기"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-12 flex-1">
          <div>
            <p className="text-xs font-sub-en tracking-[0.2em] text-[#FCA400] mb-4">
              01. BRAND
            </p>
            <h3 className="text-2xl font-bold mb-5">브랜드 스토리</h3>
            <ul className="space-y-3 text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'story' })}
                  className="hover:text-[#FCA400] text-base font-medium cursor-pointer"
                >
                  미모최강 피부과학 철학
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'story' })}
                  className="hover:text-[#FCA400] text-base font-medium cursor-pointer"
                >
                  피부과 전문의 5인 소개
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'branches' })}
                  className="hover:text-[#FCA400] text-base font-medium cursor-pointer"
                >
                  강남·압구정·일산 지점안내
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-sub-en tracking-[0.2em] text-[#FCA400] mb-4">
              02. CLINIC SPECIALTIES
            </p>
            <h3 className="text-2xl font-bold mb-5">진료분야 6대 클리닉</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CLINIC_SPECIALTIES.map((spec) => (
                <button
                  key={spec.slug}
                  type="button"
                  onClick={() => go({ page: 'clinic', slug: spec.slug })}
                  className="group p-4 rounded-[16px] bg-white/[0.04] border border-white/10 hover:border-[#FCA400] text-left luxury-transition cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-lg text-white group-hover:text-[#FCA400]">
                      {spec.krName}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#FCA400]" />
                  </div>
                  <p className="text-xs text-white/55">
                    {spec.subItems.slice(0, 3).join(' · ')}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-sub-en tracking-[0.2em] text-[#FCA400] mb-4">
              03. RESERVATION & GUIDE
            </p>
            <h3 className="text-2xl font-bold mb-5">고객센터 · 예약</h3>
            <ul className="space-y-3 text-white/75 mb-8">
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'reservation' })}
                  className="hover:text-[#FCA400] text-base font-medium cursor-pointer"
                >
                  온라인 진료 예약
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'pricing' })}
                  className="hover:text-[#FCA400] text-base font-medium cursor-pointer"
                >
                  투명 시술 가격표
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'support' })}
                  className="hover:text-[#FCA400] text-base font-medium cursor-pointer"
                >
                  자주 묻는 질문 · 공지사항
                </button>
              </li>
            </ul>
            <div className="p-5 rounded-[16px] bg-white/[0.05] border border-white/10">
              <p className="text-xs text-white/55 mb-1">대표 상담 전화</p>
              <p className="text-2xl font-bold tabular-nums text-[#FCA400] mb-3">
                {CLINIC_INFO.phone}
              </p>
              <p className="text-xs text-white/60 leading-relaxed">
                {CLINIC_INFO.hours.weekday}
                <br />
                {CLINIC_INFO.hours.saturday} ({CLINIC_INFO.hours.closed})
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LoginLookupModalProps {
  open: boolean;
  onClose: () => void;
  reservations: ReservationRecord[];
  onGoReservation: () => void;
}

export function LoginLookupModal({
  open,
  onClose,
  reservations,
  onGoReservation,
}: LoginLookupModalProps) {
  const [phoneInput, setPhoneInput] = useState('');
  const [searched, setSearched] = useState(false);

  if (!open) return null;

  const normalized = phoneInput.replace(/[^0-9]/g, '');
  const matched = searched
    ? reservations.filter(
        (r) =>
          normalized.length >= 4 &&
          r.phone.replace(/[^0-9]/g, '').includes(normalized)
      )
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="회원 로그인 및 예약 조회"
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-[24px] bg-[#161616] text-white border border-white/15 p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="font-sub-en text-xs tracking-[0.2em] text-[#FCA400]">
              MEMBER & BOOKING
            </p>
            <h3 className="text-2xl font-bold mt-1">간편 예약 조회</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#FCA400] cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-white/65 mb-5 leading-relaxed">
          온라인 예약을 접수하신 연락처를 입력하시면 예약 내역을 바로 확인하실 수
          있습니다.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSearched(true);
          }}
          className="space-y-3"
        >
          <input
            type="tel"
            value={phoneInput}
            onChange={(e) => {
              setPhoneInput(e.target.value);
              setSearched(false);
            }}
            placeholder="연락처 입력 (예: 010-1234-5678)"
            className="w-full h-12 px-4 rounded-[10px] bg-white/10 border border-white/15 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FCA400]"
          />
          <button
            type="submit"
            className="w-full h-12 rounded-[12px] bg-[#FCA400] text-[#101010] font-bold text-sm hover:bg-white luxury-transition cursor-pointer"
          >
            예약 내역 조회하기
          </button>
        </form>

        {searched && (
          <div className="mt-5 pt-5 border-t border-white/10">
            {matched.length > 0 ? (
              <div className="space-y-3 max-h-56 overflow-y-auto">
                {matched.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-[12px] bg-white/[0.05] border border-white/10 text-sm"
                  >
                    <div className="flex items-center justify-between text-[#FCA400] font-semibold mb-1">
                      <span>{item.branch}</span>
                      <span className="tabular-nums text-xs">{item.id}</span>
                    </div>
                    <p className="font-bold text-white">{item.clinicName}</p>
                    <p className="text-white/65 text-xs mt-1 tabular-nums">
                      {item.date} · {item.time} ({item.name} 님)
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-3">
                <p className="text-sm text-white/65 mb-3">
                  입력하신 연락처로 조회된 예약 내역이 없습니다.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoReservation();
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FCA400] hover:underline cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  새 온라인 예약 신청하기
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface KakaoModalProps {
  open: boolean;
  onClose: () => void;
  onGoReservation: (branchName?: string) => void;
}

export function KakaoModal({
  open,
  onClose,
  onGoReservation,
}: KakaoModalProps) {
  const [selectedBranch, setSelectedBranch] = useState('강남점');
  const [quickMessage, setQuickMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickMessage.trim()) return;
    setSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="카카오톡 1:1 빠른 상담"
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-[24px] bg-white text-[#101010] p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-[12px] bg-[#FCA400] text-[#101010] flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xl font-bold">카카오톡 1:1 빠른 상담</h3>
              <p className="text-xs text-[#666666]">
                지점별 전담 컨시어지가 신속히 답변드립니다.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F6F6F6] flex items-center justify-center hover:bg-[#101010] hover:text-white cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Branch Selector */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {BRANCHES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setSelectedBranch(b.name);
                setSent(false);
              }}
              className={`py-2.5 rounded-[10px] text-sm font-bold border cursor-pointer luxury-transition ${
                selectedBranch === b.name
                  ? 'bg-[#101010] text-[#FCA400] border-[#101010]'
                  : 'bg-[#F6F6F6] text-[#444444] border-transparent hover:border-[#DDDDDD]'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        {sent ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#FCA400] mx-auto mb-3" />
            <h4 className="text-lg font-bold mb-1">
              {selectedBranch} 상담 요청이 접수되었습니다
            </h4>
            <p className="text-sm text-[#666666] mb-5">
              진료시간 내 순차적으로 안내드리며, 빠른 진료 일정 확정은 온라인
              예약을 이용해 주세요.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setQuickMessage('');
                onClose();
                onGoReservation(selectedBranch);
              }}
              className="w-full h-12 rounded-[12px] bg-[#101010] text-white font-bold text-sm hover:bg-[#FCA400] hover:text-[#101010] cursor-pointer"
            >
              {selectedBranch} 온라인 예약 바로가기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSend} className="space-y-4">
            <textarea
              rows={3}
              value={quickMessage}
              onChange={(e) => setQuickMessage(e.target.value)}
              placeholder={`${selectedBranch} 전담 상담팀에게 궁금한 시술·비용·일정을 남겨주세요.`}
              className="w-full p-3.5 rounded-[10px] bg-[#F6F6F6] border border-[#DDDDDD] text-sm text-[#101010] placeholder:text-[#888888] focus:outline-none focus:border-[#FCA400] resize-none"
            />
            <button
              type="submit"
              className="w-full h-12 rounded-[12px] bg-[#FCA400] text-[#101010] font-bold text-sm hover:bg-[#101010] hover:text-white luxury-transition cursor-pointer"
            >
              {selectedBranch} 상담 메시지 보내기
            </button>
          </form>
        )}

        <div className="mt-5 pt-4 border-t border-[#EEEEEE] flex items-center justify-between text-xs text-[#666666]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#FCA400]" />
            강남 · 압구정 · 일산 전 지점 운영
          </span>
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="inline-flex items-center gap-1 font-bold text-[#101010] tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#FCA400]" />
            {CLINIC_INFO.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
