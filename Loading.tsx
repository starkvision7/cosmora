/* Loading primitives — all stateless, server-safe except FullPageLoading */

/* ── Spinner ─────────────────────────────────────────── */
export function Spinner({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      className={`animate-spin text-gold ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

/* ── Skeleton ────────────────────────────────────────── */
export function Skeleton({
  className = '',
  width,
  height,
}: {
  className?: string;
  width?: string | number;
  height?: string | number;
}) {
  return (
    <div
      className={`rounded-lg bg-gradient-to-r from-surface via-border to-surface animate-shimmer ${className}`}
      style={{ width, height }}
    />
  );
}

/* ── Pulsing Dots ────────────────────────────────────── */
export function PulsingDots({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-full bg-gold"
          style={{
            animation: `pulse-dot 1.4s ease-in-out ${i * 0.16}s infinite`,
          }}
        />
      ))}
    </span>
  );
}

/* ── Full Page Loading ───────────────────────────────── */
export function FullPageLoading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-midnight">
      <div className="flex flex-col items-center gap-6 animate-fade-in">
        {/* Brand */}
        <h1 className="text-3xl font-bold tracking-wider text-gradient-gold">
          COSMORA
        </h1>

        {/* Spinner */}
        <Spinner size={36} />

        <p className="text-sm text-text-muted tracking-wide">
          Aligning the stars…
        </p>
      </div>
    </div>
  );
}
