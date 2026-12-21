import { expect, it } from 'vitest';

import { chooseCard } from './autoplay';
import { closeMismatch, createGame, flip, isWon } from './engine';

const SYMBOLS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];

it('finishes any deal, and never needs more than two moves per pair', () => {
  for (let round = 0; round < 200; round += 1) {
    let game = createGame(SYMBOLS);
    const seen = new Set<number>();
    while (!isWon(game)) {
      const index = chooseCard(closeMismatch(game), seen);
      if (index === undefined) throw new Error('Autoplay is stuck');
      game = flip(game, index);
      seen.add(index);
    }
    expect(game.moves).toBeLessThanOrEqual(SYMBOLS.length * 2);
  }
});
