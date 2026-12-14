import { useId } from 'react';

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
};

/** 잉크가 고르지 않게 찍힌 질감. 앱에 한 번만 렌더링한다. */
export function StampDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.2 0 0 0 2.75" result="speckle" />
          <feComposite in="SourceGraphic" in2="speckle" operator="in" result="speckled" />
          <feTurbulence type="turbulence" baseFrequency="0.04" numOctaves="1" seed="2" result="warp" />
          <feDisplacementMap in="speckled" in2="warp" scale="2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

function Plane({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  // 착륙(입국) / 이륙 방향 비행기
  return (
    <g transform={`translate(${x} ${y}) ${flip ? 'scale(-1 1)' : ''} rotate(${flip ? -20 : 20})`}>
      <path d="M-11 0 L11 0 M2 0 L-4 -8 L-1 -8 L7 0 M2 0 L-4 8 L-1 8 L7 0 M-9 0 L-11 -4 M-9 0 L-11 4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

/** 입국 허가 / 거절 도장 (사각형 입국심사 도장) */
export function EntryStamp({ ok }: { ok: boolean }) {
  const color = ok ? '#1f4fa3' : '#b3261e';
  return (
    <svg className="entry-stamp" viewBox="0 0 260 140" width="260" height="140" role="img"
      aria-label={ok ? '입국 허가 도장' : '입국 거절 도장'} style={{ color }}>
      <g filter="url(#ink)" stroke="currentColor" fill="currentColor">
        <rect x="4" y="4" width="252" height="132" rx="16" fill="none" strokeWidth="4" />
        <rect x="12" y="12" width="236" height="116" rx="10" fill="none" strokeWidth="1.5" />
        <line x1="22" y1="44" x2="238" y2="44" strokeWidth="1.5" />
        <line x1="22" y1="100" x2="238" y2="100" strokeWidth="1.5" />
        <Plane x={36} y={29} flip={!ok} />
        <text x="140" y="34" textAnchor="middle" stroke="none" fontSize="13" fontWeight="700" letterSpacing="3.5" fontFamily="Noto Sans KR, sans-serif">
          IMMIGRATION
        </text>
        <text x="224" y="34" textAnchor="middle" stroke="none" fontSize="11" fontWeight="700" fontFamily="Noto Sans KR, sans-serif">
          {ok ? '입국' : '거절'}
        </text>
        <text x="130" y="85" textAnchor="middle" stroke="none" fontSize="36" fontFamily="Black Han Sans, sans-serif">
          {ok ? '입국 허가' : '입국 거절'}
        </text>
        <text x="30" y="120" stroke="none" fontSize="12" fontWeight="700" letterSpacing="2" fontFamily="Noto Sans KR, sans-serif">
          {ok ? 'ADMITTED' : 'DENIED'}
        </text>
        <text x="230" y="120" textAnchor="end" stroke="none" fontSize="12" fontWeight="700" letterSpacing="1" fontFamily="Noto Sans KR, sans-serif">
          {today()}
        </text>
      </g>
    </svg>
  );
}

/** 결과 화면의 원형 출입국 도장 */
export function ScoreStamp({ score }: { score: number }) {
  const id = useId().replace(/:/g, '');
  const top = `top-${id}`;
  const bottom = `bottom-${id}`;
  return (
    <svg className="score-stamp" viewBox="0 0 200 200" width="190" height="190" role="img" aria-label={`도장 ${score}개`}>
      <defs>
        <path id={top} d="M 30 100 A 70 70 0 0 1 170 100" />
        <path id={bottom} d="M 31 100 A 69 69 0 0 0 169 100" />
      </defs>
      <g filter="url(#ink)" stroke="currentColor" fill="currentColor">
        <circle cx="100" cy="100" r="94" fill="none" strokeWidth="4" />
        <circle cx="100" cy="100" r="86" fill="none" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="56" fill="none" strokeWidth="1.5" />
        <text stroke="none" fontSize="13" fontWeight="700" letterSpacing="2.5" fontFamily="Noto Sans KR, sans-serif">
          <textPath href={`#${top}`} startOffset="50%" textAnchor="middle">CAPITAL PASSPORT</textPath>
        </text>
        <text stroke="none" fontSize="12" fontWeight="700" letterSpacing="2" fontFamily="Noto Sans KR, sans-serif" dominantBaseline="hanging">
          <textPath href={`#${bottom}`} startOffset="50%" textAnchor="middle">{`★ ${today()} ★`}</textPath>
        </text>
        <text x="100" y="112" textAnchor="middle" stroke="none" fontSize={score >= 100 ? 40 : 52} fontFamily="Black Han Sans, sans-serif">
          {score}
        </text>
        <text x="100" y="134" textAnchor="middle" stroke="none" fontSize="11" fontWeight="700" letterSpacing="2.5" fontFamily="Noto Sans KR, sans-serif">
          STAMPS
        </text>
      </g>
    </svg>
  );
}
