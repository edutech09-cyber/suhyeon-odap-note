'use client';

import { Subject } from '@/types';

interface SubjectButtonProps {
  subject: Subject;
  selected: boolean;
  onClick: (subject: Subject) => void;
}

const subjectEmoji: Record<Subject, string> = {
  국어: '📖',
  영어: '✏️',
  수학: '📐',
  과학: '🔬',
  역사: '🏛️',
};

export default function SubjectButton({ subject, selected, onClick }: SubjectButtonProps) {
  return (
    <button
      onClick={() => onClick(subject)}
      className={`
        flex flex-col items-center gap-1 px-5 py-3 rounded-2xl font-bold text-sm
        border-2 transition-all duration-200 shadow-sm
        ${selected
          ? 'bg-[#FF8FAB] border-[#E05070] text-white scale-105 shadow-md'
          : 'bg-white border-[#FFB7C5] text-[#C04060] hover:bg-[#FFF0F4] hover:scale-105'
        }
      `}
    >
      <span className="text-xl">{subjectEmoji[subject]}</span>
      <span>{subject}</span>
    </button>
  );
}
