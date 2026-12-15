import { useEffect, useState } from 'react';
import { tiedRanks } from '../lib/rank';
import { fetchTop, rankingEnabled, type ScoreRow } from '../lib/ranking';
import type { Mode } from '../game/types';

interface Props {
  mode: Mode;
  /** 바꾸면 목록을 다시 불러온다 (점수 등록 직후 등) */
  reloadKey?: number;
  /** 강조할 내 닉네임 (닉네임마다 한 줄) */
  highlightName?: string;
}

const dateFmt = new Intl.DateTimeFormat('ko-KR', { month: 'numeric', day: 'numeric' });

export function RankingList({ mode, reloadKey = 0, highlightName }: Props) {
  const [rows, setRows] = useState<ScoreRow[] | null | 'loading'>('loading');

  useEffect(() => {
    let alive = true;
    setRows('loading');
    fetchTop(mode, 50).then((r) => { if (alive) setRows(r); });
    return () => { alive = false; };
  }, [mode, reloadKey]);

  if (!rankingEnabled) return <p className="rank-msg">랭킹 서버가 아직 연결되지 않았어요.</p>;
  if (rows === 'loading') return <p className="rank-msg">순위를 불러오는 중…</p>;
  if (rows === null) return <p className="rank-msg">순위를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>;
  if (rows.length === 0) return <p className="rank-msg">아직 기록이 없어요. 첫 번째 여행자가 되어 보세요!</p>;

  const ranks = tiedRanks(rows.map((r) => r.score));
  return (
    <ol className="rank-list">
      {rows.map((r, i) => {
        const me = !!highlightName && r.nickname.toLowerCase() === highlightName.toLowerCase();
        return (
          <li key={r.id} className={[me ? 'me' : '', ranks[i] <= 3 ? `podium podium--${ranks[i]}` : ''].join(' ').trim() || undefined}>
            <span className="num display">
              {ranks[i] <= 3 && <span className="sr-only">{['금', '은', '동'][ranks[i] - 1]}메달 </span>}
              {ranks[i]}
            </span>
            <span className="name">{r.nickname}</span>
            <span className="date">{dateFmt.format(new Date(r.created_at))}</span>
            <span className="display score">{r.score}</span>
          </li>
        );
      })}
    </ol>
  );
}
