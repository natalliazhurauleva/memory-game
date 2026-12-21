const PETALS = [0, 45, 90, 135, 180, 225, 270, 315];
const CORNERS = [0, 90, 180, 270];

/** A folk paper-cut rosette. One petal and one corner sprig are drawn, then turned into the rest. */
export const CardBack = () => (
  <svg viewBox="-50 -50 100 100" aria-hidden="true">
    <g fill="var(--paper)">
      {PETALS.map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          fillRule="evenodd"
          d="M0-10C9-15 9-27 0-34C-9-27-9-15 0-10ZM0-16C3-19 3-24 0-28C-3-24-3-19 0-16Z"
        />
      ))}
      <path
        fillRule="evenodd"
        d="M0-7A7 7 0 1 1 0 7A7 7 0 1 1 0-7ZM0-3A3 3 0 1 0 0 3A3 3 0 1 0 0-3Z"
      />
      {CORNERS.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M-43-43C-32-43-27-38-26-29C-35-30-42-34-43-43Z" />
          <path d="M-22-42C-14-43-9-41-6-37C-13-36-19-37-22-42Z" />
          <path d="M-42-22C-43-14-41-9-37-6C-36-13-37-19-42-22Z" />
        </g>
      ))}
    </g>
  </svg>
);
