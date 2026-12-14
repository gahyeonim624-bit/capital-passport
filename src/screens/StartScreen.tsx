import { useState, type FormEvent } from 'react';
import { HOWTO_SKIP_KEY, HowToDialog } from './HowToDialog';
import { Globe } from './Icons';
import { claimNickname } from '../lib/ranking';

export const NICK_KEY = 'capital-quiz:nickname';

export function validateNickname(raw: string): string | null {
  const n = raw.trim();
  if (n.length < 2 || n.length > 12) return '닉네임은 2~12자로 입력해 주세요';
  return null;
}

interface Props {
  onStart: (nickname: string) => void;
  onRanking: () => void;
}

export function StartScreen({ onStart, onRanking }: Props) {
  const [nickname, setNickname] = useState(() => localStorage.getItem(NICK_KEY) ?? '');
  const [error, setError] = useState('');
  const [howto, setHowto] = useState(false);
  const [checking, setChecking] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (checking) return;
    const err = validateNickname(nickname);
    if (err) {
      setError(err);
      return;
    }
    setChecking(true);
    const claim = await claimNickname(nickname);
    setChecking(false);
    if (claim === 'taken') {
      setError('이미 다른 사람이 쓰고 있는 닉네임이에요');
      return;
    }
    if (claim === 'invalid') {
      setError('쓸 수 없는 닉네임이에요');
      return;
    }
    // 'error'(서버 연결 실패)면 게임은 할 수 있게 둔다. 랭킹 등록은 결과 화면에서 실패로 표시된다.
    localStorage.setItem(NICK_KEY, nickname.trim());
    if (localStorage.getItem(HOWTO_SKIP_KEY)) onStart(nickname.trim());
    else setHowto(true);
  };

  return (
    <main className="screen screen--cover">
      <div className="cover-head">
        <span className="caps" style={{ color: 'var(--quiz)' }}>CAPITAL QUIZ · PASSPORT</span>
        <Globe />
        <h1 className="display" style={{ fontSize: 52, lineHeight: 1.05 }}>수도 여권<br />퀴즈쇼</h1>
        <p>세 번 틀리기 전까지 몇 나라나 입국할 수 있을까?<br />수도를 맞히면 여권에 도장이 찍혀요</p>
      </div>
      <form className="cover-form" onSubmit={submit} noValidate>
        <label htmlFor="nickname">여권 이름 (닉네임)</label>
        <input
          id="nickname"
          className="field field--cover"
          value={nickname}
          maxLength={12}
          autoComplete="nickname"
          placeholder="2~12자"
          onChange={(e) => { setNickname(e.target.value); setError(''); }}
        />
        <span className="error" role="alert">{error}</span>
        <button type="submit" className="btn btn--quiz" disabled={checking}>{checking ? '닉네임 확인 중…' : '도전 시작'}</button>
        <button type="button" className="btn btn--link" onClick={onRanking}>여행자 순위 보기</button>
      </form>
      <ul className="cover-rules">
        <li>목숨 3개 · 3번 틀리면 여행 끝</li>
        <li>초성 힌트 3번 · 쉬운 나라부터 점점 어렵게</li>
        <li>정답은 한글·영어 모두 가능</li>
      </ul>
      <HowToDialog open={howto} onConfirm={() => onStart(nickname.trim())} onCancel={() => setHowto(false)} />
    </main>
  );
}
