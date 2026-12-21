import { isWon } from '../game/engine';
import { formatTime } from '../game/formatTime';
import { useGameStore } from '../game/store';

export const Score = () => {
  const { game, seconds, bests, pairs, assisted, isNewBest } = useGameStore();
  const best = bests[pairs];
  const won = isWon(game);

  return (
    <div className="score">
      <dl>
        <div>
          <dt>Moves</dt>
          <dd>{game.moves}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{formatTime(seconds)}</dd>
        </div>
        <div>
          <dt>Best</dt>
          <dd>{best ? `${best.moves} moves, ${formatTime(best.seconds)}` : 'None yet'}</dd>
        </div>
      </dl>
      <p role="status">
        {won && `All pairs found in ${game.moves} moves. `}
        {won && isNewBest && 'That is your new best.'}
        {won && assisted && 'Autoplay helped, so it does not count as a best.'}
      </p>
    </div>
  );
};
