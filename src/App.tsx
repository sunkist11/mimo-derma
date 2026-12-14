import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import FloatingQuickBar from './components/FloatingQuickBar';
import EventPopup from './components/EventPopup';
import Footer from './components/Footer';
import {
  AllMenuOverlay,
  KakaoModal,
  LoginLookupModal,
} from './components/Modals';
import HeroSection from './components/sections/HeroSection';
import AiSearchSection from './components/sections/AiSearchSection';
import AdvancedPinSection from './components/sections/AdvancedPinSection';
import ClinicSpecialtiesSection from './components/sections/ClinicSpecialtiesSection';
import BrandProofAndDoctorsSection from './components/sections/BrandProofAndDoctorsSection';
import ReviewsAndBranchesSection from './components/sections/ReviewsAndBranchesSection';
import ClinicDetailPage from './components/pages/ClinicDetailPage';
import BrandStoryPage from './components/pages/BrandStoryPage';
import {
  BranchesPage,
  PricingPage,
} from './components/pages/PricingAndBranchesPages';
import {
  ReservationPage,
  SupportPage,
} from './components/pages/SupportAndReservationPages';
import type {
  ClinicSlug,
  LanguageCode,
  PageRoute,
  ReservationRecord,
} from './types/navigation';

gsap.registerPlugin(ScrollTrigger);

const RESERVATIONS_STORAGE_KEY = 'mimo_reservations_v1';

const LANGUAGE_NOTICE: Record<LanguageCode, string | null> = {
  KOR: null,
  ENG: 'English Global Concierge is available at Gangnam · Apgujeong · Ilsan (Tel. +82-2-000-0000).',
  日本語: '日本語コンシェルジュ常駐（江南・狎鴎亭・一山院 / Tel. +82-2-000-0000）',
  中文: '中文专属医疗翻译全程陪同（江南·狎鸥亭·一山院 / Tel. +82-2-000-0000）',
};

const VALID_CLINIC_SLUGS: ClinicSlug[] = [
  'lifting',
  'skinbooster',
  'pigment',
  'acne-scar',
  'petit',
  'laser-body',
];

function parseHashToRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'home') return { page: 'home' };
  if (hash === 'story') return { page: 'story' };
  if (hash === 'pricing') return { page: 'pricing' };
  if (hash === 'support') return { page: 'support' };
  if (hash === 'reservation') return { page: 'reservation' };
  if (hash.startsWith('branches')) {
    const [, branchId] = hash.split('/');
    return { page: 'branches', branchId };
  }
  if (hash.startsWith('clinic/')) {
    const slug = hash.slice('clinic/'.length) as ClinicSlug;
    if (VALID_CLINIC_SLUGS.includes(slug)) {
      return { page: 'clinic', slug };
    }
  }
  return { page: 'home' };
}

function routeToHash(r: PageRoute): string {
  switch (r.page) {
    case 'home':
      return '#/';
    case 'story':
      return '#/story';
    case 'clinic':
      return `#/clinic/${r.slug}`;
    case 'pricing':
      return '#/pricing';
    case 'branches':
      return r.branchId ? `#/branches/${r.branchId}` : '#/branches';
    case 'support':
      return '#/support';
    case 'reservation':
      return '#/reservation';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashToRoute());
  const [language, setLanguage] = useState<LanguageCode>('KOR');
  const [allMenuOpen, setAllMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [kakaoOpen, setKakaoOpen] = useState(false);
  const [externalAiQuery, setExternalAiQuery] = useState<{
    text: string;
    nonce: number;
  } | null>(null);
  const [reservations, setReservations] = useState<ReservationRecord[]>(() => {
    try {
      const saved = window.localStorage.getItem(RESERVATIONS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as ReservationRecord[]) : [];
    } catch {
      return [];
    }
  });

  const lenisRef = useRef<Lenis | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  // Sync browser back/forward navigation with hash
  useEffect(() => {
    const syncRoute = () => setRoute(parseHashToRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Scroll to top cleanly after every route transition
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  // Initialize Lenis smooth scroll linked with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll reveal animations for home sections (Split-line titles & card reveals)
  useLayoutEffect(() => {
    if (route.page !== 'home') return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced || !mainRef.current) return;

    const ctx = gsap.context(() => {
      // Split-reveal titles (stagger per line/span)
      gsap.utils.toArray<HTMLElement>('.split-reveal').forEach((heading) => {
        const lines = heading.querySelectorAll(':scope > span');
        const targets = lines.length > 0 ? lines : [heading];

        gsap.fromTo(
          targets,
          { y: 64, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Card & block reveal-up (translateY 72px -> 0, opacity 0 -> 1)
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 72, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, mainRef);

    // Refresh ScrollTrigger measurements once layout settles
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [route.page]);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: false });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateTo = useCallback((nextRoute: PageRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setRoute(nextRoute);
  }, []);

  const scrollToAiSection = useCallback(() => {
    const performScroll = () => {
      const target = document.getElementById('ai-search-section');
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (route.page !== 'home') {
      navigateTo({ page: 'home' });
      window.setTimeout(performScroll, 150);
    } else {
      performScroll();
    }
  }, [route.page, navigateTo]);

  const handleTriggerAiSearch = useCallback(
    (queryText: string) => {
      if (queryText) {
        setExternalAiQuery({ text: queryText, nonce: Date.now() });
      }
      scrollToAiSection();
    },
    [scrollToAiSection]
  );

  const handleSaveReservation = useCallback((record: ReservationRecord) => {
    setReservations((prev) => {
      const updated = [record, ...prev];
      try {
        window.localStorage.setItem(
          RESERVATIONS_STORAGE_KEY,
          JSON.stringify(updated)
        );
      } catch {
        // ignore storage failures
      }
      return updated;
    });
  }, []);

  const langNotice = LANGUAGE_NOTICE[language];

  return (
    <div className="min-h-screen bg-[#101010] text-white flex flex-col">
      <Header
        currentRoute={route}
        onNavigate={navigateTo}
        onTriggerAiSearch={handleTriggerAiSearch}
        onOpenAllMenu={() => setAllMenuOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
        onOpenKakao={() => setKakaoOpen(true)}
        language={language}
        onChangeLanguage={setLanguage}
      />

      {langNotice && (
        <div className="fixed top-[72px] lg:top-[110px] left-0 right-0 z-30 bg-[#FCA400] text-[#101010] py-2 px-4 text-center text-xs sm:text-sm font-bold flex items-center justify-center gap-3">
          <span>{langNotice}</span>
          <button
            type="button"
            onClick={() => setLanguage('KOR')}
            className="underline text-xs cursor-pointer"
          >
            한국어(KOR)
          </button>
        </div>
      )}

      <main ref={mainRef} className="flex-1">
        {route.page === 'home' && (
          <>
            <HeroSection onScrollToAi={scrollToAiSection} />
            <AiSearchSection
              externalQuery={externalAiQuery}
              onNavigate={navigateTo}
            />
            <AdvancedPinSection />
            <ClinicSpecialtiesSection onNavigate={navigateTo} />
            <BrandProofAndDoctorsSection onNavigate={navigateTo} />
            <ReviewsAndBranchesSection onNavigate={navigateTo} />
          </>
        )}

        {route.page === 'story' && <BrandStoryPage onNavigate={navigateTo} />}

        {route.page === 'clinic' && (
          <ClinicDetailPage slug={route.slug} onNavigate={navigateTo} />
        )}

        {route.page === 'pricing' && <PricingPage onNavigate={navigateTo} />}

        {route.page === 'branches' && (
          <BranchesPage
            initialBranchId={route.branchId}
            onNavigate={navigateTo}
          />
        )}

        {route.page === 'support' && (
          <SupportPage
            onNavigate={navigateTo}
            onScrollToAi={scrollToAiSection}
          />
        )}

        {route.page === 'reservation' && (
          <ReservationPage
            preselectedClinic={route.preselectedClinic}
            preselectedBranch={route.preselectedBranch}
            onSaveReservation={handleSaveReservation}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <FloatingQuickBar
        onNavigate={navigateTo}
        onScrollToAi={scrollToAiSection}
        onOpenKakao={() => setKakaoOpen(true)}
        onScrollTop={scrollToTop}
      />

      <EventPopup onNavigate={navigateTo} />

      <AllMenuOverlay
        open={allMenuOpen}
        onClose={() => setAllMenuOpen(false)}
        onNavigate={navigateTo}
      />

      <LoginLookupModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        reservations={reservations}
        onGoReservation={() => navigateTo({ page: 'reservation' })}
      />

      <KakaoModal
        open={kakaoOpen}
        onClose={() => setKakaoOpen(false)}
        onGoReservation={(branchName) =>
          navigateTo({
            page: 'reservation',
            preselectedBranch: branchName,
          })
        }
      />
    </div>
  );
}
