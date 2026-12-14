import { useId } from 'react';

/** 로고: 원형 입국 도장 + 비행기 */
export function Logo({ size = 120 }: { size?: number }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="수도 여권 퀴즈쇼 로고">
      <defs>
        <path id={`lt-${id}`} d="M 34 100 A 66 66 0 0 1 166 100" />
        <path id={`lb-${id}`} d="M 30 100 A 70 70 0 0 0 170 100" />
      </defs>
      <g fill="none" stroke="#d9c48f">
        <circle cx="100" cy="100" r="94" strokeWidth="5" />
        <circle cx="100" cy="100" r="84" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="48" strokeWidth="1.5" />
      </g>
      <text fill="#d9c48f" fontSize="15" fontWeight="700" letterSpacing="3" fontFamily="Noto Sans KR, sans-serif">
        <textPath href={`#lt-${id}`} startOffset="50%" textAnchor="middle">CAPITAL PASSPORT</textPath>
      </text>
      <text fill="#d9c48f" fontSize="13" fontWeight="700" letterSpacing="3" fontFamily="Noto Sans KR, sans-serif" dominantBaseline="hanging">
        <textPath href={`#lb-${id}`} startOffset="50%" textAnchor="middle">★ IMMIGRATION ★</textPath>
      </text>
      <g transform="translate(100 100) rotate(-35)" fill="#ffd23f">
        <path d="M-30 -4 L18 -4 L30 0 L18 4 L-30 4 Z" />
        <path d="M-2 -4 L-16 -26 L-8 -26 L12 -4 Z" />
        <path d="M-2 4 L-16 26 L-8 26 L12 4 Z" />
        <path d="M-26 -4 L-32 -14 L-27 -14 L-20 -4 Z" />
        <path d="M-26 4 L-32 14 L-27 14 L-20 4 Z" />
      </g>
    </svg>
  );
}
