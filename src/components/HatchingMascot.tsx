'use client';

export default function HatchingMascot({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 몸통 */}
      <ellipse cx="60" cy="95" rx="38" ry="35" fill="#FFB7C5" />
      {/* 머리 */}
      <ellipse cx="60" cy="58" rx="34" ry="30" fill="#FFB7C5" />
      {/* 귀 왼쪽 */}
      <ellipse cx="32" cy="35" rx="10" ry="13" fill="#FFB7C5" />
      <ellipse cx="32" cy="35" rx="6" ry="9" fill="#FF8FAB" />
      {/* 귀 오른쪽 */}
      <ellipse cx="88" cy="35" rx="10" ry="13" fill="#FFB7C5" />
      <ellipse cx="88" cy="35" rx="6" ry="9" fill="#FF8FAB" />
      {/* 눈 왼쪽 */}
      <ellipse cx="48" cy="55" rx="6" ry="7" fill="white" />
      <ellipse cx="49" cy="56" rx="3.5" ry="4" fill="#333" />
      <circle cx="50" cy="54" r="1.2" fill="white" />
      {/* 눈 오른쪽 */}
      <ellipse cx="72" cy="55" rx="6" ry="7" fill="white" />
      <ellipse cx="73" cy="56" rx="3.5" ry="4" fill="#333" />
      <circle cx="74" cy="54" r="1.2" fill="white" />
      {/* 볼 */}
      <ellipse cx="40" cy="64" rx="7" ry="5" fill="#FFD6E0" opacity="0.7" />
      <ellipse cx="80" cy="64" rx="7" ry="5" fill="#FFD6E0" opacity="0.7" />
      {/* 코 */}
      <ellipse cx="60" cy="64" rx="3" ry="2" fill="#FF8FAB" />
      {/* 입 */}
      <path d="M54 69 Q60 74 66 69" stroke="#FF8FAB" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* 배 흰 부분 */}
      <ellipse cx="60" cy="96" rx="22" ry="22" fill="#FFE4EC" />
      {/* 팔 왼쪽 */}
      <ellipse cx="26" cy="95" rx="9" ry="7" fill="#FFB7C5" transform="rotate(-20 26 95)" />
      {/* 팔 오른쪽 */}
      <ellipse cx="94" cy="95" rx="9" ry="7" fill="#FFB7C5" transform="rotate(20 94 95)" />
      {/* 다리 왼쪽 */}
      <ellipse cx="46" cy="126" rx="10" ry="8" fill="#FFB7C5" />
      {/* 다리 오른쪽 */}
      <ellipse cx="74" cy="126" rx="10" ry="8" fill="#FFB7C5" />
      {/* 꼬리 */}
      <path d="M96 105 Q115 95 110 115 Q105 125 95 118" fill="#FFB7C5" />
      {/* 하트 장식 */}
      <path d="M57 88 C57 85 54 83 54 86 C54 83 51 85 51 88 C51 91 54 94 57 96 C60 94 63 91 63 88 C63 85 60 83 60 86 C60 83 57 85 57 88Z" fill="#FF8FAB" transform="translate(3 0)" />
    </svg>
  );
}
