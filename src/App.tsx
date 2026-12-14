import { useCallback, useState } from 'react';
import { GameScreen } from './screens/GameScreen';
import { RankingScreen } from './screens/RankingScreen';
import { ResultScreen } from './screens/ResultScreen';
import { StartScreen } from './screens/StartScreen';
import { StampDefs } from './screens/Stamps';

type View =
  | { name: 'start' }
  | { name: 'ranking' }
  | { name: 'game'; round: number }
  | { name: 'result'; score: number; round: number };

export default function App() {
  const [view, setView] = useState<View>({ name: 'start' });
  const [nickname, setNickname] = useState('');
  const [round, setRound] = useState(0);

  const startGame = useCallback(() => {
    const next = round + 1;
    setRound(next);
    setView({ name: 'game', round: next });
  }, [round]);

  const onOver = useCallback((score: number) => {
    setView({ name: 'result', score, round });
  }, [round]);

  return (
    <div className="app">
      <StampDefs />
      {view.name === 'start' && (
        <StartScreen
          onStart={(n) => { setNickname(n); startGame(); }}
          onRanking={() => setView({ name: 'ranking' })}
        />
      )}
      {view.name === 'ranking' && <RankingScreen onBack={() => setView({ name: 'start' })} />}
      {view.name === 'game' && <GameScreen key={view.round} onOver={onOver} />}
      {view.name === 'result' && (
        <ResultScreen
          key={view.round}
          nickname={nickname}
          score={view.score}
          onRestart={startGame}
          onHome={() => setView({ name: 'start' })}
        />
      )}
    </div>
  );
}
