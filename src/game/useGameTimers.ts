import { useEffect, useRef } from 'react';

import { chooseCard } from './autoplay';
import { isWon } from './engine';
import { useGameStore } from './store';

const MISMATCH_MS = 900;
const AUTOPLAY_MS = 700;

/** Everything in the game that happens by itself: the clock, hiding a mismatch, and autoplay. */
export const useGameTimers = (): void => {
  const game = useGameStore((s) => s.game);
  const autoplay = useGameStore((s) => s.autoplay);
  const { flipCard, hideMismatch, tick } = useGameStore.getState();

  const started = game.moves > 0 || game.open.length > 0;
  const running = started && !isWon(game);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      if (!document.hidden) tick();
    }, 1000);
    return () => clearInterval(timer);
  }, [running, tick]);

  useEffect(() => {
    if (game.open.length < 2) return;
    const timer = setTimeout(hideMismatch, MISMATCH_MS);
    return () => clearTimeout(timer);
  }, [game.open, hideMismatch]);

  const seen = useRef(new Set<number>());
  useEffect(() => {
    if (!autoplay) {
      seen.current.clear();
      return;
    }
    game.open.forEach((index) => seen.current.add(index));
    if (game.open.length === 2) return; // Wait until the mismatch is hidden.
    const timer = setTimeout(() => {
      const index = chooseCard(game, seen.current);
      if (index !== undefined) flipCard(index);
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [autoplay, game, flipCard]);
};
