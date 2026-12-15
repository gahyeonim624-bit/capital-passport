import { useState } from 'react';
import type { Mode } from '../game/types';
import { ModeSwitch } from './ModeSwitch';
import { RankingList } from './RankingList';

export function RankingScreen({ initialMode, onBack }: { initialMode: Mode; onBack: () => void }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  return (
    <main className="screen screen--list">
      <h1 className="rank-title display" style={{ fontSize: 28 }}>명예의 전당</h1>
      <ModeSwitch value={mode} onChange={setMode} tone="paper" label="랭킹 종류" />
      <RankingList mode={mode} />
      <div className="push-bottom">
        <button type="button" className="btn btn--primary" onClick={onBack}>돌아가기</button>
      </div>
    </main>
  );
}
