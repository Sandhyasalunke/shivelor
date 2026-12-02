/* Lippan-style mandala line art, used for photo placeholders and accents. */
export function Mandala({ className }: { className?: string }) {
  const turns = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={1.1} aria-hidden="true">
      <circle cx="60" cy="60" r="57" />
      <circle cx="60" cy="60" r="50" />
      <rect x="31" y="31" width="58" height="58" transform="rotate(45 60 60)" />
      <rect x="31" y="31" width="58" height="58" />
      {turns.map((deg) => (
        <ellipse key={`p${deg}`} cx="60" cy="33" rx="7" ry="15" transform={`rotate(${deg} 60 60)`} />
      ))}
      {turns.map((deg) => (
        <circle key={`m${deg}`} cx="60" cy="9" r="3" transform={`rotate(${deg + 22.5} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="10" />
      <circle cx="60" cy="60" r="4" />
    </svg>
  );
}

/* Faint geometric pattern behind the dark Collector's Circle panels. */
export function CirclePattern({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 560"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      aria-hidden="true"
    >
      <circle cx="600" cy="280" r="330" />
      <circle cx="600" cy="280" r="250" />
      <rect x="390" y="70" width="420" height="420" />
      <rect x="390" y="70" width="420" height="420" transform="rotate(45 600 280)" />
      <path d="M600 -60 L600 620 M260 280 L940 280" />
    </svg>
  );
}
