import { useEffect, useReducer, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { COUNTRIES } from '../game/countries';
import { MAX_LIVES, gameReducer, initialState } from '../game/reducer';
import { firstLetterHint, hintSource, toChoseong } from '../game/text';
import type { Mode } from '../game/types';
import type { Tier } from '../game/types';
import { Lives } from './Icons';
import { EntryStamp } from './Stamps';

const TIER_LABEL: Record<Tier, string> = { 1: '쉬움', 2: '보통', 3: '어려움', 4: '매우 어려움' };
const CORRECT_DELAY = 700;
const WRONG_DELAY = 1500;

function Flag({ code, name }: { code: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div className="flag-box">
    <img
      className="flag"
      src={`https://flagcdn.com/w320/${code}.png`}
      alt={`${name} 국기`}
      width={200}
      height={133}
      onError={() => setFailed(true)}
    />
    </div>
  );
}

export function GameScreen({ mode, onOver }: { mode: Mode; onOver: (score: number) => void }) {
  const [state, dispatch] = useReducer(gameReducer, COUNTRIES, (c) => initialState(c, undefined, mode));
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const country = state.deck[state.index];

  useEffect(() => {
    if (state.phase === 'correct' || state.phase === 'wrong') {
      const t = setTimeout(() => {
        setInput('');
        dispatch({ type: 'next' });
      }, state.phase === 'correct' ? CORRECT_DELAY : WRONG_DELAY);
      return () => clearTimeout(t);
    }
    if (state.phase === 'over') {
      const t = setTimeout(() => onOver(state.score), WRONG_DELAY);
      return () => clearTimeout(t);
    }
    inputRef.current?.focus();
  }, [state.phase, state.index, state.score, onOver]);

  // 다음 나라 국기를 미리 받아 둔다
  useEffect(() => {
    const next = state.deck[state.index + 1];
    if (next) new Image().src = `https://flagcdn.com/w320/${next.code}.png`;
  }, [state.deck, state.index]);

  const submit = () => dispatch({ type: 'submit', input });
  const onFormSubmit = (e: FormEvent) => { e.preventDefault(); submit(); };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return; // 한글 조합 중 Enter는 무시
    e.preventDefault();
    submit();
  };

  const asking = state.phase === 'asking';
  const misses = MAX_LIVES - state.lives;
  const number = state.score + misses + (asking ? 1 : 0);
  const capitalLabel = mode === 'country'
    ? `${country.nameKo} (${country.nameEn})`
    : country.multi
    ? country.multi.join(' · ')
    : `${country.capitalKo[0]} (${country.capitalEn[0]})`;
  const hintBase = hintSource(country, mode);
  const hint = state.hintLevel === 2 ? firstLetterHint(hintBase) : toChoseong(hintBase);

  return (
    <main className="screen">
      <div className="game-top">
        <div className="game-score">
          <span className="sr-only">점수</span>
          <span className="display">{state.score}</span>
          <span className="caps">STAMPS</span>
        </div>
        <Lives lives={state.lives} max={MAX_LIVES} />
      </div>

      <div className="stage">
        <span>{number}번째 문제</span>
        <span className="stage-badge">STAGE {country.tier} · {TIER_LABEL[country.tier]}</span>
      </div>

      <section className="visa" aria-live="polite">
        <span className="caps">VISA No. {String(number).padStart(3, '0')}</span>
        <Flag key={country.code} code={country.code} name={mode === 'country' ? '이 나라' : country.nameKo} />
        {mode === 'country' ? (
          <span className="country display">이 국기는 어느 나라?</span>
        ) : (
          <span className="country display">{country.nameKo}</span>
        )}
        {mode === 'country' ? (
          <span style={{ fontSize: 14, color: 'var(--ink-soft)' }}>나라 이름을 입력하세요</span>
        ) : country.multi ? (
          <span className="multi-badge">수도 {country.multi.length}곳 · 하나만 맞혀도 정답</span>
        ) : (
          <span style={{ fontSize: 14, color: 'var(--ink-soft)' }}>이 나라의 수도는?</span>
        )}
        {state.phase === 'correct' && (
          <div className="verdict verdict--ok">
            <EntryStamp ok />
            <span className="verdict-answer">정답! {capitalLabel}</span>
          </div>
        )}
        {(state.phase === 'wrong' || state.phase === 'over') && (
          <div className="verdict verdict--bad">
            <EntryStamp ok={false} />
            <span className="verdict-answer">{state.phase === 'over' ? 'GAME OVER · ' : '땡! '}정답은 {capitalLabel}</span>
          </div>
        )}
      </section>

      <div className="tiles" aria-live="polite">
        {state.hintLevel > 0 && asking && (
          <>
            <span className="sr-only">{state.hintLevel === 2 ? '첫 글자 힌트' : '초성 힌트'} {hint}</span>
            {Array.from(hint).map((ch, i) =>
              ch === ' '
                ? <span key={i} className="tile tile--gap" aria-hidden="true" />
                : <span key={`${state.hintLevel}-${i}`} className={state.hintLevel === 2 && i === 0 ? 'tile tile--open' : 'tile'} aria-hidden="true" style={{ animationDelay: state.hintLevel === 2 ? '0ms' : `${i * 80}ms` }}>{ch}</span>,
            )}
          </>
        )}
      </div>

      <form className="answer-form" onSubmit={onFormSubmit}>
        <label htmlFor="answer" className="sr-only">{mode === 'country' ? '나라 이름 입력' : '수도 입력'} (한글/영어)</label>
        <input
          id="answer"
          ref={inputRef}
          className="field"
          value={input}
          readOnly={!asking}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder={mode === 'country' ? '나라 이름 (한글/영어)' : '수도 이름 (한글/영어)'}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <button type="submit" className="btn btn--quiz" disabled={!asking || !input.trim()}>정답!</button>
      </form>
      <div className="row">
        <button
          type="button"
          className="btn btn--outline"
          disabled={!asking || state.hintLevel >= 2 || (state.hintLevel === 0 && state.hintsLeft <= 0)}
          onClick={() => { dispatch({ type: 'hint' }); inputRef.current?.focus(); }}
        >
          {state.hintLevel === 1 ? '첫 글자 보기 (무료)' : `${state.hintLevel === 0 ? '초성 힌트' : '힌트'} ${state.hintsLeft}개 남음`}
        </button>
        <button type="button" className="btn btn--ghost" disabled={!asking} onClick={() => dispatch({ type: 'giveUp' })}>
          모르겠어요
        </button>
      </div>
    </main>
  );
}
