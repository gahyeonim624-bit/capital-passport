const HEART = 'M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z';

export function Lives({ lives, max }: { lives: number; max: number }) {
  return (
    <div className="lives" role="img" aria-label={`목숨 ${lives}개 남음`}>
      {Array.from({ length: max }, (_, i) =>
        i < lives ? (
          <svg key={i} width="28" height="28" viewBox="0 0 24 24" fill="#b3261e" aria-hidden="true"><path d={HEART} /></svg>
        ) : (
          <svg key={i} width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9bb9c" strokeWidth="1.6" aria-hidden="true"><path d={HEART} /></svg>
        ),
      )}
    </div>
  );
}
