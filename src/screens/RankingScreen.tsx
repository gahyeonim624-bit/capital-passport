import { RankingList } from './RankingList';

export function RankingScreen({ onBack }: { onBack: () => void }) {
  return (
    <main className="screen screen--list">
      <h1 className="rank-title display" style={{ fontSize: 28 }}>명예의 전당</h1>
      <RankingList />
      <div className="push-bottom">
        <button type="button" className="btn btn--primary" onClick={onBack}>돌아가기</button>
      </div>
    </main>
  );
}
