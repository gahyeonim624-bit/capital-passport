import { useEffect, useRef, useState } from 'react';
import { submitScore } from '../lib/ranking';
import { RankingList } from './RankingList';

interface Props {
  nickname: string;
  score: number;
  onRestart: () => void;
  onHome: () => void;
}

type Status = { kind: 'saving' } | { kind: 'saved'; id: number; rank: number } | { kind: 'failed' };

export function ResultScreen({ nickname, score, onRestart, onHome }: Props) {
  const [status, setStatus] = useState<Status>({ kind: 'saving' });
  const [reloadKey, setReloadKey] = useState(0);
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return; // StrictMode 이중 실행 방지
    sent.current = true;
    submitScore(nickname, score).then((r) => {
      setStatus(r ? { kind: 'saved', id: r.id, rank: r.rank } : { kind: 'failed' });
      setReloadKey((k) => k + 1);
    });
  }, [nickname, score]);

  return (
    <main className="screen">
      <div className="result-head">
        <span className="display" style={{ fontSize: 26, color: 'var(--stamp)' }}>GAME OVER</span>
        <div className="big-stamp">
          <span className="sr-only">도장 {score}개</span>
          <span className="display" aria-hidden="true">{score}</span>
          <span aria-hidden="true">STAMPS</span>
        </div>
        <span className="result-rank" role="status">
          {status.kind === 'saving' && '기록을 등록하는 중…'}
          {status.kind === 'saved' && <><b>{nickname}</b> 님은 전체 <b>{status.rank}위</b>예요</>}
          {status.kind === 'failed' && '랭킹 등록에 실패했어요'}
        </span>
      </div>
      <h2 className="rank-title display">명예의 전당</h2>
      {status.kind === 'saving'
        ? <p className="rank-msg">순위를 불러오는 중…</p>
        : <RankingList reloadKey={reloadKey} highlightId={status.kind === 'saved' ? status.id : undefined} />}
      <div className="push-bottom">
        <button type="button" className="btn btn--quiz" onClick={onRestart}>다시 도전</button>
        <button type="button" className="btn btn--ghost" onClick={onHome}>처음으로</button>
      </div>
    </main>
  );
}
