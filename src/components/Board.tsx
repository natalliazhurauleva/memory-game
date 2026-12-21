import { type KeyboardEvent, useRef } from 'react';

import { isFaceUp } from '../game/engine';
import { useGameStore } from '../game/store';
import { THEMES } from '../game/themes';
import { CardBack } from './CardBack';

const INKS = ['raspberry', 'leaf', 'cobalt', 'marigold', 'plum'];

export const Board = () => {
  const boardRef = useRef<HTMLDivElement>(null);
  const game = useGameStore((s) => s.game);
  const theme = useGameStore((s) => s.theme);
  const autoplay = useGameStore((s) => s.autoplay);
  const flipCard = useGameStore((s) => s.flipCard);
  const { symbols } = THEMES[theme];
  const names = Object.keys(symbols);

  // Arrow keys are an extra. Every card is a real button and works with Tab and Enter alone.
  const handleKeyDown = (event: KeyboardEvent) => {
    const board = boardRef.current;
    if (!board) return;
    // The number of columns depends on the screen, so read it from the layout.
    const columns = getComputedStyle(board).gridTemplateColumns.split(' ').length;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[event.key];
    if (!step) return;
    event.preventDefault();
    const cards = [...board.querySelectorAll('button')];
    cards[cards.findIndex((card) => card === document.activeElement) + step]?.focus();
  };

  return (
    <div
      ref={boardRef}
      className="board"
      role="group"
      aria-label="Board"
      data-cards={game.cards.length}
    >
      {game.cards.map((symbol, index) => {
        const faceUp = isFaceUp(game, index);
        const matched = game.matched.includes(symbol);
        const Icon = symbols[symbol];
        return (
          <button
            // Positions never change during a game, so the index is a stable key.
            key={index}
            type="button"
            className="card"
            data-face-up={faceUp}
            data-matched={matched}
            aria-label={`Card ${index + 1}: ${faceUp ? symbol : 'face down'}${matched ? ', matched' : ''}`}
            onKeyDown={handleKeyDown}
            onClick={() => {
              if (!autoplay) flipCard(index);
            }}
          >
            <span className="card-inner">
              <span className="card-side card-back">
                <CardBack />
              </span>
              <span
                className="card-side card-face"
                style={{ color: `var(--${INKS[names.indexOf(symbol) % INKS.length]})` }}
              >
                {/* Hidden symbols stay out of the page, so they cannot be found by inspecting it. */}
                {faceUp && Icon && <Icon aria-hidden="true" strokeWidth={1.6} />}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
};
