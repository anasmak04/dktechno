import { useId } from "react";

const ARM_ROTATIONS = [0, 60, -60];
const FLAME_ROTATIONS = [-72, -36, 0, 36, 72];

/**
 * Emblème DK Technologies : cercle coupé verticalement,
 * moitié gauche flocon bleu (froid), moitié droite soleil rouge-orangé (chaud).
 * Garder en cohérence avec app/icon.svg.
 */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const left = `l-${uid}`;
  const right = `r-${uid}`;
  const sun = `s-${uid}`;
  const flame = `f-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <clipPath id={left}>
          <rect x="0" y="0" width="48.5" height="100" />
        </clipPath>
        <clipPath id={right}>
          <rect x="51.5" y="0" width="48.5" height="100" />
        </clipPath>
        <linearGradient id={sun} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E63B2E" />
          <stop offset="100%" stopColor="#F47B20" />
        </linearGradient>
        <linearGradient id={flame} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E63B2E" />
          <stop offset="100%" stopColor="#F47B20" />
        </linearGradient>
      </defs>

      {/* Flocon (froid) */}
      <g
        clipPath={`url(#${left})`}
        stroke="#2F6FBF"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {ARM_ROTATIONS.map((r) => (
          <g key={r} transform={`rotate(${r} 50 50)`}>
            <path d="M50 50 H9" />
            <path d="M33 50 L25 41.5 M33 50 L25 58.5" />
            <path d="M20 50 L13 43 M20 50 L13 57" />
          </g>
        ))}
        <circle cx="50" cy="50" r="10" fill="#2F6FBF" stroke="none" />
      </g>

      {/* Soleil (chaud) */}
      <g clipPath={`url(#${right})`}>
        <circle cx="50" cy="50" r="19" fill={`url(#${sun})`} />
        {FLAME_ROTATIONS.map((r) => (
          <path
            key={r}
            transform={`rotate(${r} 50 50)`}
            d="M73 42.5 C83 41.5 91 45 97 50 C89 50.5 82 54 73 57.5 C77 52.5 77 47.5 73 42.5 Z"
            fill={`url(#${flame})`}
          />
        ))}
      </g>
    </svg>
  );
}

export function Logo({
  variant = "color",
  className = "",
}: {
  variant?: "color" | "white";
  className?: string;
}) {
  const white = variant === "white";
  return (
    <span dir="ltr" className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={
          white
            ? "grid size-11 place-items-center rounded-full bg-white p-1.5 shadow-sm"
            : "grid size-11 place-items-center"
        }
      >
        <LogoMark className="size-full" />
      </span>
      <span
        className={`font-heading text-lg leading-none font-bold tracking-wide sm:text-xl ${
          white ? "text-white" : "text-brand-blue"
        }`}
      >
        DK <span className="font-semibold">TECHNOLOGIES</span>
      </span>
    </span>
  );
}
