import { cn } from "@/lib/utils";

/** Four-point star, as in a night sky. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={cn("fill-current", className)}>
      <path d="M50 0 C53 32 68 47 100 50 C68 53 53 68 50 100 C47 68 32 53 0 50 C32 47 47 32 50 0 Z" />
    </svg>
  );
}

/** Eight-point burst. */
export function Burst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={cn("fill-current", className)}>
      <path d="M50 0 L58 30 L85 15 L70 42 L100 50 L70 58 L85 85 L58 70 L50 100 L42 70 L15 85 L30 58 L0 50 L30 42 L15 15 L42 30 Z" />
    </svg>
  );
}
