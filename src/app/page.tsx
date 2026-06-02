'use client';

import { useState } from 'react';
import { Subject, AnalysisResult } from '@/types';
import SubjectButton from '@/components/SubjectButton';
import ImageUploader from '@/components/ImageUploader';
import ResultSection from '@/components/ResultSection';
import HatchingMascot from '@/components/HatchingMascot';

const SUBJECTS: Subject[] = ['국어', '영어', '수학', '과학', '역사'];
const PROBLEM_COUNTS = [3, 5, 10, 15, 20];

export default function HomePage() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [problemCount, setProblemCount] = useState<number>(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!selectedSubject) { setError('과목을 선택해주세요! 🌸'); return; }
    if (!imageBase64) { setError('문제 사진을 업로드해주세요! 📸'); return; }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64, subject: selectedSubject, problemCount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '오류가 발생했습니다.');
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setImageBase64(null);
    setSelectedSubject(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#FFD6E7] via-[#FFC2D4] to-[#FFB7C5] pb-16">
      {/* 헤더 */}
      <header className="bg-white/70 backdrop-blur-sm shadow-sm sticky top-0 z-10 border-b-2 border-[#FFB7C5]">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <HatchingMascot className="w-12 h-12" />
          <div>
            <h1 className="text-xl font-black text-[#C04060] leading-tight">수현이의 오답노트 🎀</h1>
            <p className="text-xs text-[#FF8FAB]">하츄핑과 함께 공부해요!</p>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 pt-8 flex flex-col gap-6">
        {/* 과목 선택 */}
        <section className="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-md border-2 border-[#FFD6E0]">
          <h2 className="text-base font-bold text-[#C04060] mb-4 flex items-center gap-2">
            🎒 과목 선택
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {SUBJECTS.map((s) => (
              <SubjectButton
                key={s}
                subject={s}
                selected={selectedSubject === s}
                onClick={setSelectedSubject}
              />
            ))}
          </div>
        </section>

        {/* 이미지 업로드 */}
        <section className="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-md border-2 border-[#FFD6E0]">
          <h2 className="text-base font-bold text-[#C04060] mb-4 flex items-center gap-2">
            📸 문제 사진 업로드
          </h2>
          <ImageUploader
            preview={imageBase64}
            onImageSelect={(base64) => setImageBase64(base64)}
          />
        </section>

        {/* 문제 개수 선택 */}
        <section className="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-md border-2 border-[#FFD6E0]">
          <h2 className="text-base font-bold text-[#C04060] mb-4 flex items-center gap-2">
            🔢 생성할 문제 개수
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {PROBLEM_COUNTS.map((n) => (
              <button
                key={n}
                onClick={() => setProblemCount(n)}
                className={`
                  w-14 h-14 rounded-2xl font-black text-lg border-2 transition-all duration-200
                  ${problemCount === n
                    ? 'bg-[#FF8FAB] border-[#E05070] text-white scale-110 shadow-md'
                    : 'bg-white border-[#FFB7C5] text-[#C04060] hover:bg-[#FFF0F4] hover:scale-105'
                  }
                `}
              >
                {n}
              </button>
            ))}
          </div>
        </section>

        {/* 에러 */}
        {error && (
          <div className="bg-[#FFE4EC] border-2 border-[#FF8FAB] rounded-2xl px-5 py-4 text-[#C04060] font-bold text-center">
            {error}
          </div>
        )}

        {/* 생성 버튼 */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={`
            w-full py-5 rounded-3xl font-black text-xl text-white shadow-lg
            border-2 border-[#E05070] transition-all duration-200
            ${loading
              ? 'bg-[#FFB7C5] cursor-not-allowed'
              : 'bg-[#FF8FAB] hover:bg-[#E05070] hover:scale-[1.02] active:scale-[0.98]'
            }
          `}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin w-6 h-6" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              AI가 문제를 만들고 있어요...
            </span>
          ) : (
            '🌸 문제 생성하기!'
          )}
        </button>

        {/* 결과 */}
        {result && (
          <>
            <ResultSection result={result} />
            <button
              onClick={handleReset}
              className="w-full py-4 rounded-3xl font-bold text-[#C04060] bg-white border-2 border-[#FFB7C5] hover:bg-[#FFF0F4] transition-colors"
            >
              🔄 새 문제 업로드하기
            </button>
          </>
        )}

        {/* 하단 마스코트 */}
        {!result && (
          <div className="flex flex-col items-center gap-2 mt-4">
            <HatchingMascot className="w-24 h-24" />
            <p className="text-[#C04060] font-bold text-sm">하츄핑이 응원해요! 💕</p>
          </div>
        )}
      </div>
    </main>
  );
}
