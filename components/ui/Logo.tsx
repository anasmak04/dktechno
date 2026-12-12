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

const SIZES = {
  /** Footer, menu mobile. */
  md: {
    mark: "size-12 sm:size-14",
    text: "text-lg sm:text-xl",
    gap: "gap-2.5",
  },
  /** En-tête : nettement plus grand, sur mobile comme sur grand écran. */
  lg: {
    mark: "size-12 min-[400px]:size-14 sm:size-16 xl:size-[4.5rem]",
    text: "text-[1.05rem] min-[400px]:text-xl sm:text-2xl xl:text-[1.75rem]",
    gap: "gap-2 sm:gap-3",
  },
} as const;

export function Logo({
  variant = "color",
  size = "md",
  className = "",
}: {
  variant?: "color" | "white";
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const white = variant === "white";
  const s = SIZES[size];
  return (
    <span dir="ltr" className={`inline-flex items-center ${s.gap} ${className}`}>
      <span
        className={`grid shrink-0 place-items-center ${s.mark} ${
          white ? "rounded-full bg-white p-1.5 shadow-sm" : ""
        }`}
      >
        <LogoMark className="size-full" />
      </span>
      <span
        className={`font-heading leading-none font-bold tracking-wide whitespace-nowrap ${s.text} ${
          white ? "text-white" : "text-brand-blue"
        }`}
      >
        DK <span className="font-semibold">TECHNOLOGIES</span>
      </span>
    </span>
  );
}
