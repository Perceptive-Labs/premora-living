/* eslint-disable @next/next/no-img-element */

const WORD = "PREMORA LIVING";

/** First-visit curtain: the monogram rises, a gold hairline draws, the name spells out, then the veil lifts. */
export function Intro() {
  return (
    <div className="intro-veil fixed inset-0 z-[100] place-items-center bg-walnut-deep" aria-hidden>
      <div className="flex flex-col items-center">
        <img src="/brand/logo-light.png" alt="" className="intro-logo h-28 w-auto md:h-36" />
        <div className="intro-rule rule-gold mt-8 w-56" />
        <p className="intro-word mt-6 font-display text-xl tracking-[0.42em] text-ivory md:text-2xl">
          {WORD.split("").map((ch, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </p>
        <p className="intro-sub eyebrow mt-4 !text-gold-light/70">Home Decor · Ahmedabad</p>
      </div>
    </div>
  );
}
