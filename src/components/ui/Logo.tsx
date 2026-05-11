import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 font-display text-[22px] font-light tracking-[0.28em]",
        className,
      )}
      aria-label="LUMINITE"
    >
      <LogoMark />
      <span className="metallic-text">LUMINITE</span>
    </div>
  );
}

export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <defs>
        <linearGradient id="lmgold" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#f1d79a" />
          <stop offset="50%" stopColor="#c9a96a" />
          <stop offset="100%" stopColor="#6a4a1a" />
        </linearGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="13.5"
        stroke="url(#lmgold)"
        strokeWidth="1.2"
      />
      <path
        d="M10 10v12h10"
        stroke="url(#lmgold)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="22" cy="10" r="1.6" fill="url(#lmgold)" />
    </svg>
  );
}
