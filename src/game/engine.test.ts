import { describe, expect, it } from 'vitest';

import { closeMismatch, createGame, flip, type Game, isWon, shuffle } from './engine';

const game: Game = { cards: ['cat', 'dog', 'cat', 'dog'], open: [], matched: [], moves: 0 };
const play = (start: Game, ...cards: number[]) => cards.reduce(flip, start);

describe('shuffle', () => {
  it('keeps every item and leaves the input alone', () => {
    const items = [1, 2, 3, 4, 5];
    expect(shuffle(items).sort()).toEqual([1, 2, 3, 4, 5]);
    expect(items).toEqual([1, 2, 3, 4, 5]);
  });

  it('follows the given random source', () => {
    expect(shuffle([1, 2, 3], () => 0)).toEqual([2, 3, 1]);
  });
});

describe('game rules', () => {
  it('deals every symbol twice', () => {
    expect([...createGame(['cat', 'dog']).cards].sort()).toEqual(['cat', 'cat', 'dog', 'dog']);
  });

  it('keeps a matching pair and counts one move', () => {
    expect(play(game, 0, 2)).toMatchObject({ open: [], matched: ['cat'], moves: 1 });
  });

  it('shows a mismatch until it is closed', () => {
    const mismatch = play(game, 0, 1);
    expect(mismatch).toMatchObject({ open: [0, 1], matched: [], moves: 1 });
    expect(closeMismatch(mismatch).open).toEqual([]);
  });

  it('closes a mismatch when a third card is chosen', () => {
    expect(play(game, 0, 1, 2)).toMatchObject({ open: [2], moves: 1 });
  });

  // In version 1 a second click on the open card counted as finding its pair.
  it('does not match a card with itself', () => {
    expect(play(game, 0, 0)).toMatchObject({ open: [0], matched: [], moves: 0 });
  });

  it('ignores matched cards and positions off the board', () => {
    const state = play(game, 0, 2);
    expect(flip(state, 0)).toBe(state);
    expect(flip(state, 99)).toBe(state);
  });

  it('is won when every pair is found', () => {
    expect(isWon(play(game, 0, 2, 1))).toBe(false);
    expect(isWon(play(game, 0, 2, 1, 3))).toBe(true);
  });
});
