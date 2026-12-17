const rays = Array.from({ length: 48 }, (_, index) => index * 7.5);

/** A lunar phase scale with its corona centered on the theme boundary. */
export const EclipsePhases = () => (
  <svg
    aria-hidden
    className="eclipse-phases pointer-events-none absolute left-1/2 -translate-x-1/2"
    fill="url(#phase-ink)"
    viewBox="-132 -32 264 64"
  >
    <defs>
      <linearGradient
        gradientUnits="userSpaceOnUse"
        id="phase-ink"
        x1="-132"
        x2="132"
      >
        <stop offset="50%" stopColor="currentColor" />
        <stop offset="50%" stopColor="var(--phase-ink, currentColor)" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#phase-ink)">
      <path
        d="M-131 0H-103 M-80 0H-65 M-45 0H-31 M31 0H45 M65 0H80 M103 0H131"
        opacity=".45"
        strokeDasharray="1 3"
      />
      <circle cx="-91" r="6" />
      <circle cx="-55" r="8" />
      <circle cx="55" r="8" />
      <circle cx="91" r="6" />
      <circle r="16" />
      <g className="corona">
        {rays.map((angle) => (
          <path
            d={angle % 45 === 0 ? "M0 19V30" : "M0 19V23"}
            key={angle}
            strokeWidth={angle % 15 === 0 ? 1 : 0.5}
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
    </g>
    <path d="M-91 -6a6 6 0 0 0 0 12a4 6 0 0 1 0-12M-55 -8a8 8 0 0 0 0 16ZM55 -8a8 8 0 0 0 0 16a4 8 0 0 0 0-16" />
    <circle cx="91" r="6" />
    <circle r="13.5" />
  </svg>
);
