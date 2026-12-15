import { useCallback, useState } from 'react';
import { GameScreen } from './screens/GameScreen';
import { RankingScreen } from './screens/RankingScreen';
import { ResultScreen } from './screens/ResultScreen';
import { StartScreen } from './screens/StartScreen';
import { StampDefs } from './screens/Stamps';
import { loadMode } from './game/modes';
import type { Mode } from './game/types';

type View =
  | { name: 'start' }
  | { name: 'ranking' }
  | { name: 'game'; round: number }
  | { name: 'result'; score: number; round: number };

export default function App() {
  const [view, setView] = useState<View>({ name: 'start' });
  const [nickname, setNickname] = useState('');
  const [round, setRound] = useState(0);
  const [mode, setMode] = useState<Mode>(loadMode);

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
          onStart={(n, m) => { setNickname(n); setMode(m); startGame(); }}
          onRanking={() => setView({ name: 'ranking' })}
        />
      )}
      {view.name === 'ranking' && <RankingScreen initialMode={mode} onBack={() => setView({ name: 'start' })} />}
      {view.name === 'game' && <GameScreen key={view.round} mode={mode} onOver={onOver} />}
      {view.name === 'result' && (
        <ResultScreen
          key={view.round}
          nickname={nickname}
          mode={mode}
          score={view.score}
          onRestart={startGame}
          onHome={() => setView({ name: 'start' })}
        />
      )}
    </div>
  );
}
