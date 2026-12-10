export function Astrolabe() {
  return (
    <svg
      className="astrolabe"
      viewBox="0 0 420 420"
      aria-hidden="true"
      role="presentation"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="210" cy="210" r="198" opacity="0.35" />
        <circle cx="210" cy="210" r="168" opacity="0.28" strokeDasharray="2 6" />
        <circle cx="210" cy="210" r="132" opacity="0.4" />
        <circle cx="210" cy="210" r="96" opacity="0.25" />
        <circle cx="210" cy="210" r="54" opacity="0.45" />
        <circle cx="210" cy="210" r="8" fill="currentColor" stroke="none" opacity="0.7" />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          const x1 = 210 + Math.cos(a) * 54;
          const y1 = 210 + Math.sin(a) * 54;
          const x2 = 210 + Math.cos(a) * (i % 3 === 0 ? 198 : 168);
          const y2 = 210 + Math.sin(a) * (i % 3 === 0 ? 198 : 168);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} opacity={i % 3 === 0 ? 0.35 : 0.16} />;
        })}
        <path
          d="M210 40 L218 210 L210 380 L202 210 Z"
          opacity="0.35"
          className="astrolabe-needle"
        />
        <circle cx="286" cy="140" r="18" opacity="0.35" className="text-ember" stroke="currentColor" />
        <circle cx="286" cy="140" r="3" fill="currentColor" stroke="none" opacity="0.7" />
      </g>
      <g
        fill="currentColor"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="10"
        letterSpacing="0.08em"
        opacity="0.55"
      >
        <text x="198" y="28">
          0h
        </text>
        <text x="392" y="214">
          6h
        </text>
        <text x="196" y="408">
          12h
        </text>
        <text x="8" y="214">
          18h
        </text>
      </g>
    </svg>
  );
}
