import { useEffect, useRef, useState } from 'react';
import { submitScore, type SubmitResult } from '../lib/ranking';
import { RankingList } from './RankingList';
import { ScoreStamp } from './Stamps';
import { MODE_LABEL } from '../game/modes';
import type { Mode } from '../game/types';

interface Props {
  nickname: string;
  mode: Mode;
  score: number;
  onRestart: () => void;
  onHome: () => void;
}

type Status = { kind: 'saving' } | ({ kind: 'saved' } & SubmitResult) | { kind: 'failed' };

export function ResultScreen({ nickname, mode, score, onRestart, onHome }: Props) {
  const [status, setStatus] = useState<Status>({ kind: 'saving' });
  const [reloadKey, setReloadKey] = useState(0);
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return; // StrictMode 이중 실행 방지
    sent.current = true;
    submitScore(nickname, score, mode).then((r) => {
      setStatus(r ? { kind: 'saved', ...r } : { kind: 'failed' });
      setReloadKey((k) => k + 1);
    });
  }, [nickname, score, mode]);

  return (
    <main className="screen screen--list">
      <div className="result-head">
        <span className="display" style={{ fontSize: 26, color: 'var(--stamp)' }}>GAME OVER</span>
        <ScoreStamp score={score} />
        <span className="result-rank" role="status">
          {status.kind === 'saving' && '기록을 등록하는 중…'}
          {status.kind === 'saved' && status.improved && <>새 최고 기록! <b>{nickname}</b> 님은 전체 <b>{status.rank}위</b>예요</>}
          {status.kind === 'saved' && !status.improved && <>최고 기록 <b>{status.best}점</b> · 전체 <b>{status.rank}위</b>예요</>}
          {status.kind === 'failed' && '랭킹 등록에 실패했어요'}
        </span>
      </div>
      <h2 className="rank-title display">명예의 전당 <span className="rank-mode">{MODE_LABEL[mode]}</span></h2>
      {status.kind === 'saving'
        ? <p className="rank-msg">순위를 불러오는 중…</p>
        : <RankingList mode={mode} reloadKey={reloadKey} highlightName={nickname} />}
      <div className="push-bottom">
        <button type="button" className="btn btn--quiz" onClick={onRestart}>다시 도전</button>
        <button type="button" className="btn btn--ghost" onClick={onHome}>처음으로</button>
      </div>
    </main>
  );
}
