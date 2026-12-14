import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { EVENT_POPUP_SLIDES } from '../data/clinicData';
import type { ClinicSlug, PageRoute } from '../types/navigation';
import ClinicImage from './ClinicImage';

interface EventPopupProps {
  onNavigate: (route: PageRoute) => void;
}

const STORAGE_KEY = 'mimo_popup_hide_date';

function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

export default function EventPopup({ onNavigate }: EventPopupProps) {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    try {
      const hiddenDate = window.localStorage.getItem(STORAGE_KEY);
      if (hiddenDate === getTodayKey()) {
        return;
      }
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % EVENT_POPUP_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [visible]);

  if (!visible) return null;

  const slide = EVENT_POPUP_SLIDES[index];

  const handleHideToday = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, getTodayKey());
    } catch {
      // ignore
    }
    setVisible(false);
  };

  const handleCardAction = () => {
    setVisible(false);
    if (slide.targetSlug === 'reservation') {
      onNavigate({ page: 'reservation' });
    } else if (slide.targetSlug === 'pricing') {
      onNavigate({ page: 'pricing' });
    } else {
      onNavigate({ page: 'clinic', slug: slide.targetSlug as ClinicSlug });
    }
  };

  return (
    <div
      role="dialog"
      aria-label="미모최강피부과 이벤트 안내"
      className="fixed bottom-[68px] md:bottom-7 right-4 md:right-[112px] z-40 w-[300px] sm:w-[330px] rounded-[20px] overflow-hidden bg-[#161616] text-white border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
    >
      {/* Image + Text Overlay */}
      <div
        onClick={handleCardAction}
        className="relative h-[220px] w-full overflow-hidden cursor-pointer group"
      >
        <ClinicImage
          src={slide.image}
          alt={slide.title}
          className="h-full w-full object-cover group-hover:scale-105 luxury-transition"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/55 to-black/20" />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="font-sub-en text-[11px] tracking-[0.18em] text-[#FCA400] font-bold">
            {slide.tag}
          </span>
          <span className="text-[11px] font-semibold tabular-nums text-white/80 bg-black/50 backdrop-blur-sm px-2.5 py-0.5 rounded-full">
            {index + 1} / {EVENT_POPUP_SLIDES.length}
          </span>
        </div>
        <div className="absolute bottom-4 left-5 right-5">
          <h4 className="text-[20px] font-bold leading-[1.25] tracking-[-0.02em] whitespace-pre-line mb-1.5">
            {slide.title}
          </h4>
          <p className="text-[12.5px] text-white/75 line-clamp-2 leading-relaxed">
            {slide.subtitle}
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="px-4 py-3 bg-[#101010] border-t border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setIndex(
                (prev) =>
                  (prev - 1 + EVENT_POPUP_SLIDES.length) %
                  EVENT_POPUP_SLIDES.length
              )
            }
            className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:border-[#FCA400] hover:text-[#FCA400] cursor-pointer"
            aria-label="이전 이벤트"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setIndex((prev) => (prev + 1) % EVENT_POPUP_SLIDES.length)
            }
            className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:border-[#FCA400] hover:text-[#FCA400] cursor-pointer"
            aria-label="다음 이벤트"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleCardAction}
            className="ml-1 inline-flex items-center gap-1 text-[12px] font-semibold text-[#FCA400] hover:underline cursor-pointer"
          >
            자세히
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex items-center gap-3 text-[12px] text-white/65">
          <button
            type="button"
            onClick={handleHideToday}
            className="hover:text-white cursor-pointer whitespace-nowrap"
          >
            오늘 하루 보지 않기
          </button>
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="inline-flex items-center gap-0.5 text-white font-semibold hover:text-[#FCA400] cursor-pointer whitespace-nowrap"
          >
            <span>닫기</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
