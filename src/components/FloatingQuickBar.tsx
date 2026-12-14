import {
  Sparkles,
  MapPin,
  ReceiptText,
  CalendarCheck,
  MessageCircle,
  ArrowUp,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import type { PageRoute } from '../types/navigation';

interface FloatingQuickBarProps {
  onNavigate: (route: PageRoute) => void;
  onScrollToAi: () => void;
  onOpenKakao: () => void;
  onScrollTop: () => void;
}

export default function FloatingQuickBar({
  onNavigate,
  onScrollToAi,
  onOpenKakao,
  onScrollTop,
}: FloatingQuickBarProps) {
  return (
    <>
      {/* Desktop Right Floating 6-Card Quick Bar */}
      <aside
        aria-label="빠른 메뉴"
        className="hidden md:flex fixed right-5 xl:right-7 top-1/2 -translate-y-1/2 z-40 flex-col gap-2.5"
      >
        {/* 1. AI Highlight Card (Gold -> Gray Gradient) */}
        <button
          type="button"
          onClick={onScrollToAi}
          className="group w-[80px] h-[80px] rounded-[12px] bg-gradient-to-br from-[#FCA400] via-[#D99B26] to-[#4A4A4A] text-white p-2 flex flex-col items-center justify-center text-center shadow-[0_10px_24px_rgba(0,0,0,0.28)] hover:scale-105 luxury-transition cursor-pointer"
        >
          <Sparkles className="w-5 h-5 mb-1.5 text-white shrink-0" strokeWidth={1.8} />
          <span className="text-[10.5px] font-bold leading-[1.25] tracking-[-0.02em]">
            AI로 내 피부
            <br />
            알아보기
          </span>
        </button>

        {/* 2. 지점안내 */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'branches' })}
          className="w-[80px] h-[80px] rounded-[12px] bg-white text-[#101010] border border-[#E5E5E5] p-2 flex flex-col items-center justify-center text-center shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:border-[#FCA400] hover:-translate-y-0.5 luxury-transition cursor-pointer"
        >
          <MapPin className="w-5 h-5 mb-1.5 text-[#FCA400]" strokeWidth={1.8} />
          <span className="text-[11px] font-semibold leading-tight">지점안내</span>
        </button>

        {/* 3. 시술 가격표 */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'pricing' })}
          className="w-[80px] h-[80px] rounded-[12px] bg-white text-[#101010] border border-[#E5E5E5] p-2 flex flex-col items-center justify-center text-center shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:border-[#FCA400] hover:-translate-y-0.5 luxury-transition cursor-pointer"
        >
          <ReceiptText className="w-5 h-5 mb-1.5 text-[#FCA400]" strokeWidth={1.8} />
          <span className="text-[11px] font-semibold leading-tight">시술 가격표</span>
        </button>

        {/* 4. 온라인 예약 */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'reservation' })}
          className="w-[80px] h-[80px] rounded-[12px] bg-white text-[#101010] border border-[#E5E5E5] p-2 flex flex-col items-center justify-center text-center shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:border-[#FCA400] hover:-translate-y-0.5 luxury-transition cursor-pointer"
        >
          <CalendarCheck className="w-5 h-5 mb-1.5 text-[#FCA400]" strokeWidth={1.8} />
          <span className="text-[11px] font-semibold leading-tight">온라인 예약</span>
        </button>

        {/* 5. 카카오톡 상담 */}
        <button
          type="button"
          onClick={onOpenKakao}
          className="w-[80px] h-[80px] rounded-[12px] bg-white text-[#101010] border border-[#E5E5E5] p-2 flex flex-col items-center justify-center text-center shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:border-[#FCA400] hover:-translate-y-0.5 luxury-transition cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 mb-1.5 text-[#FCA400]" strokeWidth={1.8} />
          <span className="text-[11px] font-semibold leading-tight">
            카카오톡
            <br />
            상담
          </span>
        </button>

        {/* 6. 맨 위로 */}
        <button
          type="button"
          onClick={onScrollTop}
          className="w-[80px] h-[80px] rounded-[12px] bg-white text-[#101010] border border-[#E5E5E5] p-2 flex flex-col items-center justify-center text-center shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:bg-[#101010] hover:text-white hover:border-[#101010] luxury-transition cursor-pointer"
          aria-label="맨 위로 이동"
        >
          <ArrowUp className="w-5 h-5 mb-1 text-[#FCA400]" strokeWidth={2} />
          <span className="text-[11px] font-semibold leading-tight">맨 위로</span>
        </button>
      </aside>

      {/* Mobile Bottom Fixed Bar (전화 | 카톡 | 예약) */}
      <nav
        aria-label="모바일 빠른 상담"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[56px] bg-[#101010]/95 backdrop-blur-md border-t border-white/15 grid grid-cols-3 divide-x divide-white/15"
      >
        <a
          href={`tel:${CLINIC_INFO.phone}`}
          className="flex items-center justify-center gap-1.5 text-white text-[13px] font-semibold active:bg-white/10"
        >
          <Phone className="w-4 h-4 text-[#FCA400]" />
          <span>전화</span>
        </a>
        <button
          type="button"
          onClick={onOpenKakao}
          className="flex items-center justify-center gap-1.5 text-white text-[13px] font-semibold active:bg-white/10"
        >
          <MessageCircle className="w-4 h-4 text-[#FCA400]" />
          <span>카톡</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'reservation' })}
          className="flex items-center justify-center gap-1.5 bg-[#FCA400] text-[#101010] text-[13px] font-bold"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>예약</span>
        </button>
      </nav>
    </>
  );
}
