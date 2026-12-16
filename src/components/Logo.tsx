/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

/** Monogram + wordmark. `tone="light"` swaps to the ivory-ink monogram for dark grounds. */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="Premora Living, home" className={`group flex items-center gap-3 ${className}`}>
      <img
        src={tone === "light" ? "/brand/logo-light.png" : "/brand/logo.png"}
        alt=""
        className="h-10 w-auto transition-transform duration-700 ease-[var(--ease-lux)] group-hover:-translate-y-0.5"
      />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.05rem] tracking-[0.3em] ${tone === "light" ? "text-ivory" : "text-ink"}`}>
          PREMORA
        </span>
        <span className="mt-1 font-sans text-[0.55rem] font-medium uppercase tracking-[0.62em] text-gold">Living</span>
      </span>
    </Link>
  );
}
