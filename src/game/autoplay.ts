import { type Game, isFaceUp } from './engine';

/**
 * Picks the next card for a player who never forgets. It only looks at symbols of cards it has
 * already seen, so it plays by the same rules as everyone else.
 */
export const chooseCard = (game: Game, seen: ReadonlySet<number>): number | undefined => {
  const hidden = game.cards.map((_, i) => i).filter((i) => !isFaceUp(game, i));
  const partnerOf = (index: number) =>
    [...seen].find((i) => i !== index && game.cards[i] === game.cards[index]);

  const [first] = game.open;
  if (game.open.length === 1 && first !== undefined) {
    return partnerOf(first) ?? hidden.find((i) => !seen.has(i));
  }

  const remembered = hidden.find((i) => seen.has(i) && partnerOf(i) !== undefined);
  return remembered ?? hidden.find((i) => !seen.has(i));
};
