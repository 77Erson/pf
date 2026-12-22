import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
  /** Colour used to cut the tick marks into the wedge. Match the surface behind the logo. */
  cutColor?: string;
  title?: string;
}

/**
 * The erson.studio mark: a clock ring with a quarter-turn wedge.
 * The ring uses currentColor so it reads on both paper and ink.
 */
export function LogoMark({
  className,
  cutColor = "hsl(var(--background))",
  title = "erson.studio",
}: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("h-8 w-8", className)}
      role="img"
      aria-label={title}
    >
      <path
        d="M48.5 11.03 A39 39 0 1 0 88.97 51.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
      />
      <path d="M52 48 L52 5.05 A45 45 0 0 1 94.95 48 Z" fill="#FF5A1F" />
      <path d="M64 26 L74 8.7 M74 36 L91.3 26" stroke={cutColor} strokeWidth="3.5" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-8 w-8" />
      <span className="font-display text-lg font-bold tracking-tight leading-none">
        erson<span className="text-accent">.</span>studio
      </span>
    </span>
  );
}

/** Small wedge used for the process phases: fills by `progress` (0–1) in `color`. */
export function PhaseWedge({
  progress,
  color,
  className,
}: {
  progress: number;
  color: string;
  className?: string;
}) {
  const angle = Math.min(Math.max(progress, 0), 1) * 360;
  const rad = ((angle - 90) * Math.PI) / 180;
  const r = 34;
  const x = 50 + r * Math.cos(rad);
  const y = 50 + r * Math.sin(rad);
  const largeArc = angle > 180 ? 1 : 0;
  const d =
    angle >= 360
      ? "M50 16 A34 34 0 1 1 49.99 16 Z"
      : `M50 50 L50 16 A${r} ${r} 0 ${largeArc} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`;

  return (
    <svg viewBox="0 0 100 100" className={cn("h-12 w-12", className)} aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="6" />
      <path d={d} fill={color} />
      <circle cx="50" cy="50" r="4" fill="currentColor" />
    </svg>
  );
}
