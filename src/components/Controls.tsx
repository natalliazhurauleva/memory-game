import { useGameStore } from '../game/store';
import { PAIR_COUNTS, type PairCount, THEME_NAMES, type ThemeName, THEMES } from '../game/themes';

export const Controls = () => {
  const { theme, pairs, autoplay, newGame, toggleAutoplay } = useGameStore();

  return (
    <div className="controls">
      <label>
        Theme
        <select value={theme} onChange={(e) => newGame({ theme: e.target.value as ThemeName })}>
          {THEME_NAMES.map((name) => (
            <option key={name} value={name}>
              {THEMES[name].label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Cards
        <select
          value={pairs}
          onChange={(e) => newGame({ pairs: Number(e.target.value) as PairCount })}
        >
          {PAIR_COUNTS.map((count) => (
            <option key={count} value={count}>
              {count * 2}
            </option>
          ))}
        </select>
      </label>
      <button type="button" onClick={toggleAutoplay}>
        {autoplay ? 'Stop autoplay' : 'Autoplay'}
      </button>
      <button type="button" className="button-primary" onClick={() => newGame()}>
        New game
      </button>
    </div>
  );
};
