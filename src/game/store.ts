import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { closeMismatch, createGame, flip, type Game, isWon, shuffle } from './engine';
import { type PairCount, type ThemeName, THEMES } from './themes';

export interface Best {
  moves: number;
  seconds: number;
}

interface GameState {
  theme: ThemeName;
  pairs: PairCount;
  game: Game;
  seconds: number;
  autoplay: boolean;
  /** True once autoplay has touched this game, so its result does not count as a best. */
  assisted: boolean;
  bests: Partial<Record<PairCount, Best>>;
  isNewBest: boolean;

  newGame: (settings?: { theme?: ThemeName; pairs?: PairCount }) => void;
  flipCard: (index: number) => void;
  hideMismatch: () => void;
  tick: () => void;
  toggleAutoplay: () => void;
}

const deal = (theme: ThemeName, pairs: PairCount): Game =>
  createGame(shuffle(Object.keys(THEMES[theme].symbols)).slice(0, pairs));

const isBetter = (result: Best, best: Best | undefined): boolean =>
  !best ||
  result.moves < best.moves ||
  (result.moves === best.moves && result.seconds < best.seconds);

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      theme: 'animals',
      pairs: 8,
      game: deal('animals', 8),
      seconds: 0,
      autoplay: false,
      assisted: false,
      bests: {},
      isNewBest: false,

      newGame: (settings = {}) => {
        const { theme = get().theme, pairs = get().pairs } = settings;
        set({
          theme,
          pairs,
          game: deal(theme, pairs),
          seconds: 0,
          autoplay: false,
          assisted: false,
          isNewBest: false,
        });
      },

      flipCard: (index) => {
        const { game, pairs, seconds, bests, assisted } = get();
        const next = flip(game, index);
        if (next === game) return;
        if (!isWon(next)) {
          set({ game: next });
          return;
        }
        const result = { moves: next.moves, seconds };
        const isNewBest = !assisted && isBetter(result, bests[pairs]);
        set({
          game: next,
          autoplay: false,
          isNewBest,
          bests: isNewBest ? { ...bests, [pairs]: result } : bests,
        });
      },

      hideMismatch: () => set(({ game }) => ({ game: closeMismatch(game) })),

      tick: () => set(({ seconds }) => ({ seconds: seconds + 1 })),

      toggleAutoplay: () => {
        if (isWon(get().game)) get().newGame();
        set(({ autoplay }) => ({ autoplay: !autoplay, assisted: true }));
      },
    }),
    {
      name: 'memory-game/v2',
      version: 1,
      // Autoplay is left out: a reloaded page should not start playing by itself.
      partialize: ({ theme, pairs, game, seconds, assisted, bests, isNewBest }) => ({
        theme,
        pairs,
        game,
        seconds,
        assisted,
        bests,
        isNewBest,
      }),
    },
  ),
);
