import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { App } from './App';
import { useGameStore } from './game/store';

const card = (position: number) =>
  screen.getByRole('button', { name: new RegExp(`^Card ${position}:`) });

beforeEach(() => {
  useGameStore.setState({ bests: {} });
  useGameStore.getState().newGame({ theme: 'animals', pairs: 3 });
  useGameStore.setState((s) => ({
    game: { ...s.game, cards: ['cat', 'dog', 'fish', 'cat', 'dog', 'fish'] },
  }));
});

afterEach(() => vi.useRealTimers());

it('hides a mismatch after a moment', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  render(<App />);
  await user.click(card(1));
  await user.click(card(2));
  expect(card(2)).toHaveAccessibleName('Card 2: dog');

  act(() => vi.advanceTimersByTime(1000));
  expect(card(2)).toHaveAccessibleName('Card 2: face down');
});

it('reports the win and keeps the best result', async () => {
  const user = userEvent.setup();
  render(<App />);
  for (const position of [1, 4, 2, 5, 3, 6]) await user.click(card(position));

  expect(screen.getByRole('status')).toHaveTextContent(
    'All pairs found in 3 moves. That is your new best.',
  );
  expect(useGameStore.getState().bests[3]?.moves).toBe(3);
});

it('does not reveal hidden symbols in the page', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.card-face svg')).toBeNull();
});

it('finishes the game by itself with autoplay, without setting a best', () => {
  vi.useFakeTimers();
  render(<App />);
  act(() => screen.getByRole('button', { name: 'Autoplay' }).click());
  for (let i = 0; i < 40; i += 1) act(() => vi.advanceTimersByTime(500));

  expect(screen.getByRole('status')).toHaveTextContent('Autoplay helped');
  expect(useGameStore.getState().bests).toEqual({});
});
