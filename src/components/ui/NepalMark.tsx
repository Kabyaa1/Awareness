/** Minimal flat geometric brand emblem inspired by Nepal's twin-pennant silhouette. */
export function NepalMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={[className, 'shrink-0'].join(' ')}
    >
      <path
        d="M6 3L25 13H12L26 24H6V3Z"
        fill="var(--color-crimson)"
        stroke="var(--color-civic-blue)"
        strokeWidth="2.2"
        strokeLinejoin="miter"
      />
      <rect x="4" y="2" width="2.2" height="28" fill="var(--color-civic-blue)" />
      <circle cx="11.5" cy="19.5" r="2.1" fill="var(--color-surface)" />
      <circle cx="11.2" cy="9.8" r="1.4" fill="var(--color-surface)" />
    </svg>
  );
}
