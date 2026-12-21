import { Board } from './components/Board';
import { Controls } from './components/Controls';
import { Score } from './components/Score';
import { useGameTimers } from './game/useGameTimers';

export const App = () => {
  useGameTimers();

  return (
    <>
      <header>
        <h1>Memory game</h1>
        <Controls />
      </header>
      <main>
        <Score />
        <Board />
      </main>
    </>
  );
};
