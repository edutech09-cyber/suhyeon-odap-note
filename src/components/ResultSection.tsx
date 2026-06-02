'use client';

import { AnalysisResult } from '@/types';
import { useState } from 'react';

interface ResultSectionProps {
  result: AnalysisResult;
}

export default function ResultSection({ result }: ResultSectionProps) {
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});
  const [showFillAnswers, setShowFillAnswers] = useState<Record<number, boolean>>({});

  const toggleAnswer = (n: number) =>
    setShowAnswers((prev) => ({ ...prev, [n]: !prev[n] }));

  const toggleFillAnswer = (n: number) =>
    setShowFillAnswers((prev) => ({ ...prev, [n]: !prev[n] }));

  return (
    <div className="flex flex-col gap-8 mt-6">
      {/* 주제 & 개념 요약 */}
      <div className="bg-white rounded-3xl border-2 border-[#FFB7C5] p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#C04060] mb-1 flex items-center gap-2">
          🌟 분석 주제
        </h2>
        <p className="text-[#E05070] font-semibold text-lg mb-4">{result.topic}</p>
        <h3 className="text-base font-bold text-[#C04060] mb-2 flex items-center gap-2">
          📚 핵심 개념 요약
        </h3>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{result.conceptSummary}</p>
      </div>

      {/* 유사 문제 */}
      <div className="bg-white rounded-3xl border-2 border-[#FFB7C5] p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#C04060] mb-4 flex items-center gap-2">
          ✏️ 유사 문제
        </h2>
        <div className="flex flex-col gap-5">
          {result.similarProblems.map((p) => (
            <div key={p.number} className="bg-[#FFF8FA] rounded-2xl p-4 border border-[#FFD6E0]">
              <p className="font-bold text-[#C04060] mb-2">문제 {p.number}.</p>
              <p className="text-gray-800 mb-3 whitespace-pre-line">{p.question}</p>
              {p.options && p.options.length > 0 && (
                <ul className="mb-3 flex flex-col gap-1">
                  {p.options.map((opt, i) => (
                    <li key={i} className="text-gray-700 text-sm">
                      {opt}
                    </li>
                  ))}
                </ul>
              )}
              <button
                onClick={() => toggleAnswer(p.number)}
                className="text-sm px-4 py-1.5 rounded-full bg-[#FFB7C5] text-white font-bold hover:bg-[#FF8FAB] transition-colors"
              >
                {showAnswers[p.number] ? '정답 숨기기' : '정답 보기'}
              </button>
              {showAnswers[p.number] && (
                <div className="mt-3 p-3 bg-[#FFE4EC] rounded-xl">
                  <p className="text-[#C04060] font-bold">정답: {p.answer}</p>
                  <p className="text-gray-600 text-sm mt-1">{p.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 빈칸 채우기 */}
      <div className="bg-white rounded-3xl border-2 border-[#FFB7C5] p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#C04060] mb-4 flex items-center gap-2">
          🎀 빈칸 채우기 문제 (10개)
        </h2>
        <div className="flex flex-col gap-4">
          {result.fillInTheBlank.map((p) => (
            <div key={p.number} className="bg-[#FFF8FA] rounded-2xl p-4 border border-[#FFD6E0]">
              <p className="font-bold text-[#C04060] text-sm mb-1">빈칸 {p.number}</p>
              <p className="text-gray-800 mb-3 whitespace-pre-line">{p.sentence}</p>
              <button
                onClick={() => toggleFillAnswer(p.number)}
                className="text-sm px-4 py-1.5 rounded-full bg-[#FFB7C5] text-white font-bold hover:bg-[#FF8FAB] transition-colors"
              >
                {showFillAnswers[p.number] ? '정답 숨기기' : '정답 보기'}
              </button>
              {showFillAnswers[p.number] && (
                <div className="mt-2 px-3 py-2 bg-[#FFE4EC] rounded-xl">
                  <p className="text-[#C04060] font-bold">정답: {p.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
