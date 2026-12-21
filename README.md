# Memory game

Find the matching pairs in as few moves as you can.

**[Play it](https://natalliazhurauleva.github.io/memory-game/)**

![The board with a few pairs found](docs/game.png)

## What it does

- Three themes and four board sizes, from 6 to 20 cards
- Keeps your best result for each size
- Saves an unfinished game, so a reload does not lose it
- Autoplay: watch a player who never forgets a card
- Works with a mouse, touch, Tab and Enter, or the arrow keys

## Stack

React 19, TypeScript, Zustand and Vite. Tests use Vitest, React Testing Library and Playwright with axe.

## How it is built

| File                                            | Role                                                 |
| ----------------------------------------------- | ---------------------------------------------------- |
| [`engine.ts`](src/game/engine.ts)               | The rules, as pure functions                         |
| [`autoplay.ts`](src/game/autoplay.ts)           | Picks the next card from the cards seen so far       |
| [`store.ts`](src/game/store.ts)                 | Zustand store: settings, best results and saving     |
| [`useGameTimers.ts`](src/game/useGameTimers.ts) | The clock, hiding a mismatch and the autoplay rhythm |

## Decisions

- **The rules know nothing about React or time.** They are tested without rendering anything.
- **Autoplay plays fair.** It only uses symbols of cards that were already turned over. A test plays 200 random deals and checks that it never needs more than two moves per pair.
- **Hidden symbols are not in the page.** A card's symbol is rendered only while it is face up.
- **A quick player never waits.** Choosing a third card closes a mismatch at once.

## Run it

Needs Node 22 or newer.

```sh
npm install
npm run dev
```

| Command         | What it does                                |
| --------------- | ------------------------------------------- |
| `npm test`      | Unit and component tests                    |
| `npm run e2e`   | Browser tests against the production build  |
| `npm run lint`  | ESLint, including accessibility rules       |
| `npm run build` | Type check and production build into `dist` |

The first browser test run needs `npx playwright install chromium`.
