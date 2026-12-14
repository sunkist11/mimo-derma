import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Globe,
  Menu,
  Search,
  User,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { CLINIC_INFO, CLINIC_SPECIALTIES } from '../data/clinicData';
import type { ClinicSlug, LanguageCode, PageRoute } from '../types/navigation';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onTriggerAiSearch: (query: string) => void;
  onOpenAllMenu: () => void;
  onOpenLogin: () => void;
  onOpenKakao: () => void;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
}

type GnbKey = 'story' | ClinicSlug | 'support';

interface GnbItem {
  key: GnbKey;
  label: string;
  route: PageRoute;
  subItems: { label: string; route: PageRoute }[];
}

const GNB_ITEMS: GnbItem[] = [
  {
    key: 'story',
    label: '브랜드 스토리',
    route: { page: 'story' },
    subItems: [
      { label: '미모최강 철학 & 약속', route: { page: 'story' } },
      { label: '피부과 전문의 5인 소개', route: { page: 'story' } },
      { label: '정품·정량 실명제', route: { page: 'story' } },
      { label: '지점별 공간 안내', route: { page: 'branches' } },
    ],
  },
  ...CLINIC_SPECIALTIES.map((spec) => ({
    key: spec.slug as GnbKey,
    label: spec.gnbLabel,
    route: { page: 'clinic', slug: spec.slug } as PageRoute,
    subItems: spec.subItems.map((item) => ({
      label: item,
      route: { page: 'clinic', slug: spec.slug } as PageRoute,
    })),
  })),
  {
    key: 'support',
    label: '고객센터',
    route: { page: 'support' },
    subItems: [
      { label: '온라인 진료 예약', route: { page: 'reservation' } },
      { label: '투명 시술 가격표', route: { page: 'pricing' } },
      { label: '지점 및 오시는 길', route: { page: 'branches' } },
      { label: '자주 묻는 질문 · 공지', route: { page: 'support' } },
    ],
  },
];

const LANGUAGES: LanguageCode[] = ['KOR', 'ENG', '日本語', '中文'];

export default function Header({
  currentRoute,
  onNavigate,
  onTriggerAiSearch,
  onOpenAllMenu,
  onOpenLogin,
  onOpenKakao,
  language,
  onChangeLanguage,
}: HeaderProps) {
  const [hidden, setHidden] = useState(false);
  const [activeMega, setActiveMega] = useState<GnbKey | null>(null);
  const [channelOpen, setChannelOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [floatingAiQuery, setFloatingAiQuery] = useState('');
  const [channelToast, setChannelToast] = useState<string | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastScrollY.current + 6) {
        setHidden(true);
        setActiveMega(null);
        setChannelOpen(false);
        setLangOpen(false);
      } else if (y < lastScrollY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChannelClick = (name: string) => {
    setChannelOpen(false);
    if (name === '카카오톡') {
      onOpenKakao();
      return;
    }
    setChannelToast(`미모최강피부과 공식 ${name} 채널로 연결 준비 중입니다.`);
    window.setTimeout(() => setChannelToast(null), 2600);
  };

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = floatingAiQuery.trim();
    onTriggerAiSearch(trimmed);
    if (trimmed) setFloatingAiQuery('');
  };

  const activeMegaItem = GNB_ITEMS.find((item) => item.key === activeMega);

  const isRouteActive = (item: GnbItem) => {
    if (item.route.page === 'clinic' && currentRoute.page === 'clinic') {
      return item.route.slug === currentRoute.slug;
    }
    return item.route.page === currentRoute.page;
  };

  return (
    <>
      <header
        onMouseLeave={() => {
          setActiveMega(null);
          setChannelOpen(false);
          setLangOpen(false);
        }}
        className={`fixed top-0 left-0 right-0 z-50 bg-white text-[#101010] border-b border-[#E8E8E8] transition-transform duration-400 ease-[cubic-bezier(0.63,0.04,0.53,1)] ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="section-container h-[72px] lg:h-[110px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCA400] rounded-lg py-1"
            aria-label="미모최강피부과의원 홈으로 이동"
          >
            <span className="flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-[10px] bg-[#101010] text-[#FCA400] group-hover:bg-[#FCA400] group-hover:text-[#101010] luxury-transition shrink-0">
              <svg
                className="h-6 w-6"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 3L28 16L16 29L4 16L16 3Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M11 20V12L16 17L21 12V20"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="flex flex-col text-left leading-none">
              <span className="text-[19px] lg:text-[22px] font-bold tracking-[-0.03em] text-[#101010] whitespace-nowrap">
                {CLINIC_INFO.shortName}
              </span>
              <span className="hidden sm:block font-sub-en text-[10px] tracking-[0.22em] text-[#777777] mt-1 whitespace-nowrap">
                MIMOCHOEGANG DERMATOLOGY
              </span>
            </span>
          </button>

          {/* Desktop Right Two-Row Stack (Utility + GNB) */}
          <div className="hidden lg:flex flex-col items-end justify-center gap-2.5 flex-1 min-w-0">
            {/* Top Utility Row */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'branches' })}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FCA400] text-[#101010] text-[13px] font-bold hover:bg-[#101010] hover:text-white luxury-transition whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" />
                지점안내
              </button>

              {/* Channel Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setChannelOpen((v) => !v);
                    setLangOpen(false);
                  }}
                  className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#FCA400] text-[#101010] text-[13px] font-bold hover:bg-[#101010] hover:text-white luxury-transition whitespace-nowrap shrink-0 cursor-pointer"
                  aria-expanded={channelOpen}
                >
                  채널
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      channelOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {channelOpen && (
                  <div className="absolute right-0 mt-2 w-40 rounded-[12px] bg-white border border-[#DDDDDD] shadow-xl py-1.5 z-50">
                    {['블로그', '유튜브', '인스타그램', '카카오톡'].map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => handleChannelClick(ch)}
                        className="w-full flex items-center justify-between px-4 py-2 text-[13px] font-medium text-[#222222] hover:bg-[#F6F6F6] hover:text-[#FCA400] text-left cursor-pointer"
                      >
                        <span>{ch}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="h-4 w-px bg-[#DDDDDD] mx-1" aria-hidden="true" />

              {/* Language Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setLangOpen((v) => !v);
                    setChannelOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[13px] font-semibold text-[#333333] hover:text-[#FCA400] luxury-transition whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label="언어 선택"
                >
                  <Globe className="w-4 h-4" />
                  <span>{language}</span>
                </button>
                {langOpen && (
                  <div className="absolute right-0 mt-2 w-28 rounded-[12px] bg-white border border-[#DDDDDD] shadow-xl py-1.5 z-50">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => {
                          onChangeLanguage(lang);
                          setLangOpen(false);
                        }}
                        className={`w-full px-3.5 py-1.5 text-left text-[13px] font-semibold hover:bg-[#F6F6F6] cursor-pointer ${
                          language === lang ? 'text-[#FCA400]' : 'text-[#222222]'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Login */}
              <button
                type="button"
                onClick={onOpenLogin}
                className="p-2 rounded-lg text-[#222222] hover:text-[#FCA400] hover:bg-[#F6F6F6] luxury-transition cursor-pointer"
                aria-label="로그인 및 예약 조회"
                title="로그인 / 예약 조회"
              >
                <User className="w-[18px] h-[18px]" />
              </button>

              {/* All Menu Hamburger */}
              <button
                type="button"
                onClick={onOpenAllMenu}
                className="p-2 rounded-lg text-[#101010] hover:text-[#FCA400] hover:bg-[#F6F6F6] luxury-transition cursor-pointer"
                aria-label="전체 메뉴 열기"
                title="전체 메뉴"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom GNB Row */}
            <nav
              className="flex items-center gap-5 xl:gap-7"
              aria-label="주 메뉴"
            >
              {GNB_ITEMS.map((item) => {
                const active = isRouteActive(item);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onMouseEnter={() => setActiveMega(item.key)}
                    onFocus={() => setActiveMega(item.key)}
                    onClick={() => {
                      setActiveMega(null);
                      onNavigate(item.route);
                    }}
                    className={`relative py-1 text-[15px] xl:text-[16px] font-semibold tracking-[-0.02em] whitespace-nowrap shrink-0 cursor-pointer luxury-transition ${
                      active || activeMega === item.key
                        ? 'text-[#FCA400]'
                        : 'text-[#101010] hover:text-[#FCA400]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FCA400] transition-transform duration-300 origin-left ${
                        active || activeMega === item.key
                          ? 'scale-x-100'
                          : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'branches' })}
              className="px-3 py-1.5 rounded-full bg-[#FCA400] text-[#101010] text-xs font-bold whitespace-nowrap"
            >
              지점안내
            </button>
            <button
              type="button"
              onClick={onOpenLogin}
              className="p-2.5 text-[#101010]"
              aria-label="예약 조회"
            >
              <User className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onOpenAllMenu}
              className="p-2.5 text-[#101010]"
              aria-label="전체 메뉴 열기"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        {activeMegaItem && (
          <div className="hidden lg:block border-t border-[#EEEEEE] bg-white/98 backdrop-blur-md shadow-2xl">
            <div className="section-container py-8 flex items-start justify-between gap-12">
              <div className="max-w-xs">
                <p className="font-sub-en text-xs tracking-[0.2em] text-[#FCA400] mb-2">
                  MIMOCHOEGANG CLINIC
                </p>
                <h3 className="text-2xl font-bold text-[#101010] tracking-[-0.02em] mb-2">
                  {activeMegaItem.label}
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  피부과 전문의 1:1 정밀 진단과 정품·정량 실명제로 가장 안전하고
                  확실한 피부 변화를 설계합니다.
                </p>
              </div>
              <div className="flex-1 grid grid-cols-3 xl:grid-cols-5 gap-3">
                {activeMegaItem.subItems.map((sub) => (
                  <button
                    key={sub.label}
                    type="button"
                    onClick={() => {
                      setActiveMega(null);
                      onNavigate(sub.route);
                    }}
                    className="group flex items-center justify-between px-4 py-3.5 rounded-[12px] bg-[#F6F6F6] hover:bg-[#101010] hover:text-white text-[#101010] text-[14px] font-semibold text-left luxury-transition cursor-pointer"
                  >
                    <span className="truncate">{sub.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#FCA400] shrink-0 opacity-70 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Fixed Right AI Search Bar directly below Header */}
      <div
        className={`fixed right-5 xl:right-10 z-40 hidden md:block transition-all duration-400 ease-[cubic-bezier(0.63,0.04,0.53,1)] ${
          hidden ? 'top-4' : 'top-[84px] lg:top-[126px]'
        }`}
      >
        <form
          onSubmit={handleAiSubmit}
          className="flex items-center w-[340px] lg:w-[390px] h-[48px] bg-white/95 backdrop-blur-md rounded-[10px] border border-[#DDDDDD] shadow-[0_12px_32px_rgba(0,0,0,0.16)] p-1.5 pl-2 focus-within:border-[#FCA400] luxury-transition"
        >
          <span className="inline-flex items-center justify-center h-8 px-3 rounded-[8px] bg-gradient-to-r from-[#FCA400] to-[#FFCE6B] text-[#101010] font-display-en text-[13px] tracking-tight shrink-0">
            AI
          </span>
          <input
            type="text"
            value={floatingAiQuery}
            onChange={(e) => setFloatingAiQuery(e.target.value)}
            placeholder="궁금한 피부 고민을 입력해 주세요"
            className="flex-1 min-w-0 bg-transparent px-3 text-[13.5px] font-medium text-[#101010] placeholder:text-[#7A7A7A] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="AI 피부 고민 검색"
            className="flex items-center justify-center h-8 w-8 rounded-[8px] text-[#101010] hover:bg-[#101010] hover:text-[#FCA400] luxury-transition shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Subtle Toast for Channel Feedback */}
      {channelToast && (
        <div className="fixed top-[130px] left-1/2 -translate-x-1/2 z-[60] px-5 py-3 rounded-[12px] bg-[#101010] text-white border border-[#FCA400]/40 shadow-2xl text-sm font-medium">
          {channelToast}
        </div>
      )}
    </>
  );
}
