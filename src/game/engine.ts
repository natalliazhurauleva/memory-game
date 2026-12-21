/** Game rules as pure functions: no React, no timers, no storage. */

export interface Game {
  /** Symbol under each card, by position. Every symbol appears twice. */
  readonly cards: readonly string[];
  /** Positions of the cards turned over in the current move: none, one or two. */
  readonly open: readonly number[];
  readonly matched: readonly string[];
  readonly moves: number;
}

type Random = () => number;

/** Fisher-Yates. Sorting by a random comparator, the usual shortcut, does not shuffle evenly. */
export const shuffle = <T>(items: readonly T[], random: Random = Math.random): T[] => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j] as T, result[i] as T];
  }
  return result;
};

export const createGame = (symbols: readonly string[], random?: Random): Game => ({
  cards: shuffle([...symbols, ...symbols], random),
  open: [],
  matched: [],
  moves: 0,
});

export const isFaceUp = (game: Game, index: number): boolean =>
  game.open.includes(index) || game.matched.includes(game.cards[index] ?? '');

export const isWon = (game: Game): boolean => game.matched.length === game.cards.length / 2;

/** Turns a mismatched pair back over. */
export const closeMismatch = (game: Game): Game =>
  game.open.length === 2 ? { ...game, open: [] } : game;

export const flip = (game: Game, index: number): Game => {
  // Choosing a third card closes the mismatch at once, so quick players never have to wait.
  const current = closeMismatch(game);
  const symbol = current.cards[index];
  if (symbol === undefined || isFaceUp(current, index)) return game;

  const [first] = current.open;
  if (first === undefined) return { ...current, open: [index] };

  const moves = current.moves + 1;
  return current.cards[first] === symbol
    ? { ...current, open: [], matched: [...current.matched, symbol], moves }
    : { ...current, open: [first, index], moves };
};
