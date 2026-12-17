import { cn } from "@/lib/cn";

/**
 * Logo KAIROSS — proposition technique en attendant le logo validé.
 * Le symbole évoque un cadran : un cercle et un repère unique,
 * « le moment opportun » (kairos en grec ancien).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.9" />
      <line x1="16" y1="16" x2="25.2" y2="6.8" stroke="var(--color-electric)" strokeWidth="2.25" strokeLinecap="round" />
      <circle cx="16" cy="16" r="2.25" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-[0.95rem] font-semibold tracking-[0.22em]">KAIROSS</span>
    </span>
  );
}
