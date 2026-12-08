/** Ali, the original baby elephant mascot. Colours come from the design tokens. */
export function Ali({
  className = "",
  breathing = false,
}: {
  className?: string;
  breathing?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`${breathing ? "breathe " : ""}${className}`}
      aria-hidden="true"
    >
      <g className="fill-secondary">
        <ellipse cx="46" cy="88" rx="40" ry="48" />
        <ellipse cx="154" cy="88" rx="40" ry="48" />
      </g>
      <g className="fill-accent">
        <ellipse cx="44" cy="90" rx="23" ry="31" />
        <ellipse cx="156" cy="90" rx="23" ry="31" />
      </g>
      <g className="fill-numbers stroke-secondary" strokeWidth="4">
        <ellipse cx="72" cy="178" rx="20" ry="15" />
        <ellipse cx="128" cy="178" rx="20" ry="15" />
        <ellipse cx="100" cy="94" rx="56" ry="60" />
        <path
          d="M86 112c0 28-2 46 14 56 12 7 28 2 28-10-8 6-18 3-17-8l3-38"
          strokeLinecap="round"
        />
      </g>
      <g className="fill-text">
        <circle cx="76" cy="90" r="7" />
        <circle cx="124" cy="90" r="7" />
      </g>
      <g className="fill-surface">
        <circle cx="78.5" cy="87.5" r="2.5" />
        <circle cx="126.5" cy="87.5" r="2.5" />
      </g>
      <g className="fill-accent" opacity="0.7">
        <circle cx="63" cy="110" r="8" />
        <circle cx="137" cy="110" r="8" />
      </g>
      <path
        d="M92 38q8-16 16 0"
        className="fill-none stroke-secondary"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
