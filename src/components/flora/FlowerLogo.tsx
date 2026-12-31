/**
 * Custom fine-art pressed botanical rose emblem replacing all text titles.
 * Designed in warm muted faded-rose (#A8877F), dried sage (#8A8F7E),
 * and fine charcoal ink (#1E1D1B) to match the hand-drawn graphite intro.
 */
export function FlowerLogo({
  size = 44,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Botanical flower emblem"
      role="img"
      className={className}
    >
      {/* Delicate outer hair-ring */}
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="#A8877F"
        strokeWidth="0.75"
        strokeOpacity="0.45"
        strokeDasharray="2 3"
      />
      {/* Stem */}
      <path
        d="M32 30C31.6 39 32.4 47 30.2 55"
        stroke="#8A8F7E"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Left sage leaf */}
      <path
        d="M31.5 43C25.5 41.2 22.8 38.6 21.2 36.2C25.2 36.2 28.8 38.4 31.5 41.8"
        stroke="#8A8F7E"
        strokeWidth="1"
        fill="rgba(138, 143, 126, 0.22)"
        strokeLinejoin="round"
      />
      {/* Right sage leaf */}
      <path
        d="M31.8 47.2C37.2 45.4 40.2 43 41.8 40.6C37.8 40.6 34.4 42.6 31.8 45.8"
        stroke="#8A8F7E"
        strokeWidth="1"
        fill="rgba(138, 143, 126, 0.22)"
        strokeLinejoin="round"
      />
      {/* Outer 5 faded-rose watercolour petals */}
      <g fill="rgba(168, 135, 127, 0.32)" stroke="#A8877F" strokeWidth="0.95">
        <ellipse cx="32" cy="16.2" rx="6.2" ry="8.4" />
        <ellipse cx="41.2" cy="22.8" rx="6" ry="8" transform="rotate(68 41.2 22.8)" />
        <ellipse cx="37.8" cy="32.4" rx="5.6" ry="7.6" transform="rotate(142 37.8 32.4)" />
        <ellipse cx="26.2" cy="32.4" rx="5.6" ry="7.6" transform="rotate(-142 26.2 32.4)" />
        <ellipse cx="22.8" cy="22.8" rx="6" ry="8" transform="rotate(-68 22.8 22.8)" />
      </g>
      {/* Inner rose swirl */}
      <path
        d="M32 21.5C34.4 21.5 35.8 23.4 35.2 25.4C34.6 27.6 31.6 28.4 29.6 27.2C27.8 26.1 27.6 23.5 29.2 22.2"
        stroke="#7D5D55"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <circle cx="32" cy="24.6" r="2.1" fill="#A8877F" opacity="0.82" />
    </svg>
  );
}
