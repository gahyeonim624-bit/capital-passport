import { RankingList } from './RankingList';

export function RankingScreen({ onBack }: { onBack: () => void }) {
  return (
    <main className="screen">
      <h1 className="rank-title display" style={{ fontSize: 28 }}>명예의 전당</h1>
      <p className="rank-msg" style={{ padding: 0 }}>상위 50명 · 닉네임마다 최고 기록 1개 · 같은 점수면 먼저 달성한 사람이 위</p>
      <RankingList />
      <div className="push-bottom">
        <button type="button" className="btn btn--primary" onClick={onBack}>돌아가기</button>
      </div>
    </main>
  );
}
