import { useEffect, useState, useCallback } from 'react';
import {
  Search,
  ArrowUpRight,
  Loader2,
  AlertCircle,
  CalendarCheck,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { AI_EXAMPLE_CHIPS } from '../../data/clinicData';
import type { AiConsultResult, ClinicSlug, PageRoute } from '../../types/navigation';
import { demoConsult } from '../../lib/demoConsult';

interface AiSearchSectionProps {
  externalQuery: { text: string; nonce: number } | null;
  onNavigate: (route: PageRoute) => void;
}

export default function AiSearchSection({
  externalQuery,
  onNavigate,
}: AiSearchSectionProps) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiConsultResult | null>(null);
  const [askedQuery, setAskedQuery] = useState('');

  const runConsult = useCallback(async (input: string) => {
    const cleaned = input.replace(/^ex\)\s*/i, '').trim();
    if (!cleaned) return;

    setQuery(cleaned);
    setAskedQuery(cleaned);
    setLoading(true);
    setError(null);

    try {
      if (import.meta.env.VITE_STATIC_DEMO === 'true') {
        setResult(await demoConsult(cleaned));
        return;
      }
      const res = await fetch('/api/ai-consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: cleaned }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'AI 피부 분석 요청을 처리하지 못했습니다.');
      }

      setResult(data as AiConsultResult);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'AI 피부 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
      setError(msg);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (externalQuery && externalQuery.text.trim()) {
      runConsult(externalQuery.text);
    }
  }, [externalQuery, runConsult]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runConsult(query);
  };

  return (
    <section
      id="ai-search-section"
      aria-label="미모최강 AI 피부 상담"
      className="relative bg-[#101010] text-white section-py border-t border-white/10"
    >
      <div className="section-container">
        <div className="max-w-[1040px] mx-auto text-center">
          {/* Heading */}
          <p className="font-sub-en text-xs sm:text-sm tracking-[0.28em] text-white/50 mb-5 reveal-up">
            AI DERMATOLOGY CONSULTATION
          </p>
          <h2 className="section-title text-white mb-4 split-reveal">
            <span className="block">무엇을 도와드릴까요?</span>
            <span className="block mt-1">
              <span className="text-[#FCA400]">미모최강AI</span>에 물어보세요
            </span>
          </h2>
          <p className="text-[16px] sm:text-[19px] font-medium text-white/60 mb-12 lg:mb-14 reveal-up">
            현재 고민 중인 피부 증상을 자유롭게 입력하시면 예상되는 피부 고민과
            맞춤 클리닉을 안내해 드립니다.
          </p>

          {/* Large White Search Input (1000px x 80px desktop) */}
          <form
            onSubmit={handleSubmit}
            className="relative max-w-[1000px] mx-auto reveal-up"
          >
            <div className="flex items-center w-full h-[64px] md:h-[80px] rounded-[10px] bg-white px-4 md:px-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)] focus-within:ring-2 focus-within:ring-[#FCA400] luxury-transition">
              <span className="hidden sm:inline-flex items-center justify-center h-9 px-3.5 rounded-[8px] bg-gradient-to-r from-[#FCA400] to-[#FFC95C] text-[#101010] font-display-en text-sm mr-4 shrink-0">
                AI
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="예: 볼에 기미가 짙어졌어요 / 턱선이 무너지고 탄력이 떨어졌어요"
                aria-label="피부 고민 입력"
                className="flex-1 min-w-0 h-full bg-transparent text-[15px] md:text-[20px] font-medium text-[#101010] placeholder:text-[#8E8E8E] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="ml-3 h-[44px] md:h-[52px] px-4 md:px-6 rounded-[10px] bg-[#101010] text-white hover:bg-[#FCA400] hover:text-[#101010] disabled:opacity-40 inline-flex items-center gap-2 font-bold text-sm md:text-base luxury-transition shrink-0 cursor-pointer"
                aria-label="AI 분석 시작"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
                <span className="hidden sm:inline">분석하기</span>
              </button>
            </div>
          </form>

          {/* Example Query Chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 md:gap-3 reveal-up">
            {AI_EXAMPLE_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={loading}
                onClick={() => runConsult(chip)}
                className="px-4 py-2.5 rounded-[12px] bg-white/[0.06] border border-white/12 text-[13.5px] md:text-[14.5px] font-medium text-white/80 hover:border-[#FCA400] hover:text-[#FCA400] hover:bg-white/[0.1] luxury-transition cursor-pointer whitespace-nowrap"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="mt-12 p-10 rounded-[24px] bg-white/[0.04] border border-white/10 text-left">
              <div className="flex items-center gap-3 text-[#FCA400] mb-4">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="font-semibold text-base">
                  미모최강 AI가 &ldquo;{askedQuery}&rdquo; 고민을 분석하고 있습니다...
                </span>
              </div>
              <div className="space-y-3 animate-pulse">
                <div className="h-5 w-2/3 bg-white/10 rounded" />
                <div className="h-4 w-full bg-white/10 rounded" />
                <div className="h-4 w-4/5 bg-white/10 rounded" />
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="mt-12 p-6 md:p-8 rounded-[20px] bg-[#241616] border border-red-400/30 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white mb-1">AI 피부 분석 안내</p>
                  <p className="text-sm text-white/75 leading-relaxed">{error}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => runConsult(askedQuery || query)}
                className="px-4 py-2.5 rounded-[10px] bg-white/10 hover:bg-[#FCA400] hover:text-[#101010] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                다시 시도
              </button>
            </div>
          )}

          {/* Structured Gemini Result */}
          {result && !loading && (
            <div className="mt-12 rounded-[28px] bg-[#171717] border border-white/15 p-6 sm:p-10 text-left shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10">
                <div>
                  <p className="text-xs font-sub-en tracking-[0.2em] text-[#FCA400] mb-1">
                    AI SKIN CONSULTATION REPORT
                  </p>
                  <p className="text-sm text-white/60">
                    입력하신 고민: <span className="text-white font-semibold">&ldquo;{askedQuery}&rdquo;</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setQuery('');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/60 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  새로 질문하기
                </button>
              </div>

              {/* 1. Suspected Skin Concern */}
              <div className="py-7 border-b border-white/10">
                <p className="text-xs font-bold text-[#FCA400] mb-2">
                  01. 의심되는 피부 고민
                </p>
                <h3 className="text-2xl sm:text-[26px] font-bold text-white tracking-[-0.02em] mb-3">
                  {result.suspectedConcern.title}
                </h3>
                <p className="text-[15.5px] sm:text-[16.5px] text-white/80 leading-[1.7] mb-5">
                  {result.suspectedConcern.summary}
                </p>
                {result.suspectedConcern.careTips?.length > 0 && (
                  <div className="flex flex-col sm:flex-row gap-3">
                    {result.suspectedConcern.careTips.map((tip, i) => (
                      <div
                        key={i}
                        className="flex-1 px-4 py-3 rounded-[12px] bg-white/[0.04] border border-white/10 text-sm text-white/75"
                      >
                        <span className="text-[#FCA400] font-bold mr-2">TIP {i + 1}</span>
                        {tip}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. Recommended Clinics & Treatments */}
              <div className="py-7 border-b border-white/10">
                <p className="text-xs font-bold text-[#FCA400] mb-4">
                  02. 추천 클리닉 · 맞춤 시술 안내
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {result.recommendations.map((rec, idx) => (
                    <button
                      key={`${rec.clinicSlug}-${idx}`}
                      type="button"
                      onClick={() =>
                        onNavigate({
                          page: 'clinic',
                          slug: (rec.clinicSlug as ClinicSlug) || 'lifting',
                        })
                      }
                      className="group p-5 rounded-[18px] bg-[#101010] border border-white/12 hover:border-[#FCA400] text-left flex flex-col justify-between luxury-transition cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-semibold text-[#FCA400]">
                            {rec.clinicName}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-[#FCA400] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 luxury-transition" />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-[#FCA400] luxury-transition">
                          {rec.treatmentName}
                        </h4>
                        <p className="text-sm text-white/70 leading-relaxed mb-4">
                          {rec.reason}
                        </p>
                      </div>
                      <p className="text-xs font-medium text-white/50 pt-3 border-t border-white/10">
                        {rec.expectedBenefit}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Mandatory Clinical Disclaimer & Booking CTA */}
              <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-start gap-3 max-w-2xl">
                  <ShieldCheck className="w-5 h-5 text-[#FCA400] shrink-0 mt-0.5" />
                  <p className="text-sm text-white/75 leading-relaxed">
                    {result.disclaimer ||
                      '정확한 진단은 내원 상담이 필요합니다. 피부과 전문의의 3D 정밀 진단 후 개인 피부 상태에 맞는 시술 계획이 확정됩니다.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'reservation',
                      preselectedClinic: result.recommendations[0]?.clinicSlug,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-[12px] bg-[#FCA400] text-[#101010] font-bold text-sm hover:bg-white luxury-transition shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <CalendarCheck className="w-4 h-4" />
                  전문의 1:1 내원 상담 예약
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
