"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categoryBySlug } from "@/lib/products";
import { REELS, reelPoster, reelPreview, reelVideo, type Reel } from "@/lib/reels";
import { STORE } from "@/lib/site";
import { Eyebrow, RevealTitle } from "./ui";

type Lenis = { stop(): void; start(): void };
const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

function InstagramGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.3} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function Arrow({ dir = 1 }: { dir?: 1 | -1 }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-4 w-4 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.2} aria-hidden>
      <path d="M4 12h15m-5-6 6 6-6 6" />
    </svg>
  );
}

/** The tile's 6 s silent preview, playing only while it is (mostly) on screen. */
function ReelPreview({ reel, className = "" }: { reel: Reel; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.6 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={reelPreview(reel)}
      poster={reelPoster(reel)}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

/** The full reel, with sound. Opening the viewer is a tap, so browsers allow sound; if one refuses, it plays muted. */
function FullReel({ reel, muted, onMuted }: { reel: Reel; muted: boolean; onMuted: (m: boolean) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = muted;
    v.play().catch(() => {
      v.muted = true;
      onMuted(true);
      v.play().catch(() => {});
    });
    // only on mount: later mute changes are applied below without restarting
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (ref.current) ref.current.muted = muted;
  }, [muted]);
  return (
    <video
      ref={ref}
      src={reelVideo(reel)}
      poster={reelPoster(reel)}
      loop
      playsInline
      preload="auto"
      className="h-full w-full object-cover"
    />
  );
}

/**
 * "On Instagram": showroom reels in a manual rail (inspired by Nvision's "Worn by Our Clients").
 * Tiles loop a short silent preview; a tap opens the full reel with sound and the collections seen in it.
 */
export function Reels() {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [open, setOpen] = useState<number | null>(null);

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-reel]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 280) + 24) * (window.innerWidth >= 768 ? 2 : 1), behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-walnut-deep py-24 text-ivory md:py-36">
      {/* soft gold haze */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto mb-12 flex w-full max-w-[1600px] flex-col items-center gap-8 px-5 text-center md:mb-16 md:flex-row md:items-end md:justify-between md:gap-6 md:px-10 md:text-left">
        <div className="w-full min-w-0 md:w-auto">
          <Eyebrow className="text-gold-light/80">On Instagram</Eyebrow>
          <RevealTitle text="Walk the store,|<em class='text-gold'>before you visit.</em>" className="mt-6 text-4xl leading-[1.04] text-ivory md:text-6xl" />
          <p data-reveal className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-ivory/60 md:mx-0 md:text-base">
            Reels from our showroom floor in Tragad, by our team and creators who came by. Tap one to watch it with sound.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3" data-reveal>
          <a
            href={STORE.instagram}
            target="_blank"
            rel="noreferrer"
            className="mr-2 inline-flex h-12 items-center gap-2.5 rounded-full border border-ivory/25 px-5 text-[0.68rem] font-medium uppercase tracking-[0.26em] text-ivory transition-colors duration-500 hover:border-gold-light hover:bg-gold-light hover:text-ink"
          >
            <InstagramGlyph />
            Follow
          </a>
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              onClick={() => go(d)}
              disabled={d === -1 ? edge.start : edge.end}
              aria-label={d === -1 ? "Previous reels" : "Next reels"}
              className="hidden h-12 w-12 place-items-center rounded-full border border-ivory/25 text-ivory transition-all duration-500 hover:border-ivory hover:bg-ivory hover:text-ink disabled:pointer-events-none disabled:opacity-30 md:grid"
            >
              <Arrow dir={d} />
            </button>
          ))}
        </div>
      </div>

      <div
        ref={track}
        onScroll={update}
        className="no-scrollbar relative flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:scroll-px-10 md:gap-6 md:px-10"
      >
        {REELS.map((r, i) => {
          return (
            <button
              key={r.id}
              type="button"
              data-reel
              onClick={() => setOpen(i)}
              aria-label={`Play reel: ${r.caption}`}
              className="group relative w-[62vw] shrink-0 snap-start text-left sm:w-[38vw] md:w-[min(19vw,44vh)] md:min-w-[230px]"
              data-cursor="Play"
            >
              <div className={`relative aspect-[9/16] overflow-hidden bg-walnut ${i % 2 ? "rounded-[3px]" : "arch-sm"}`}>
                <ReelPreview reel={r} className="transition-transform duration-[1.2s] ease-[var(--ease-lux)] group-hover:scale-[1.04]" />
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />
                <span className="absolute right-3.5 top-3.5 text-ivory/90">
                  <InstagramGlyph />
                </span>
                <span className="absolute left-3.5 top-3.5 font-display text-xs text-gold-light/90">{String(i + 1).padStart(2, "0")}</span>
                <span className="absolute inset-0 ring-1 ring-inset ring-gold-light/0 transition-[box-shadow] duration-500 group-hover:ring-gold-light/50" />
              </div>
              <p className="mt-5 font-display text-lg italic leading-snug text-ivory transition-colors duration-500 group-hover:text-gold-light md:text-xl">{r.caption}</p>
              <p className="mt-2 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-gold-light/70">
                {r.length} · {r.credit ?? "Showroom tour"}
              </p>
            </button>
          );
        })}
        <a
          href={STORE.instagram}
          target="_blank"
          rel="noreferrer"
          className="group flex w-[50vw] shrink-0 snap-start flex-col items-center justify-center gap-4 text-center sm:w-[30vw] md:w-[16vw]"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full border border-ivory/25 transition-colors duration-500 group-hover:border-gold-light group-hover:text-gold-light">
            <InstagramGlyph className="h-6 w-6" />
          </span>
          <span className="text-[0.66rem] font-medium uppercase tracking-[0.26em] text-ivory/80">More on Instagram</span>
          <span className="text-xs text-ivory/50">{STORE.instagramHandle}</span>
        </a>
      </div>

      <AnimatePresence>{open !== null && <ReelViewer index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function ReelViewer({ index, onIndex, onClose }: { index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const reel = REELS[index];
  const cats = reel.categories.map(categoryBySlug).filter((c) => c !== undefined);
  const [muted, setMuted] = useState(false);
  const n = REELS.length;
  const step = useCallback((d: 1 | -1) => onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis()?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lenis()?.start();
    };
  }, [onClose, step]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Reel: ${reel.caption}`}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      data-lenis-prevent
    >
      <div className="absolute inset-0 bg-ink/85 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        className="relative flex max-h-[calc(100svh-32px)] w-full max-w-[960px] flex-col overflow-y-auto bg-paper text-ink md:grid md:h-[min(760px,calc(100svh-80px))] md:max-h-none md:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)] md:overflow-hidden"
        initial={{ scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 10 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* the reel */}
        <div className="relative h-[52svh] w-full shrink-0 bg-walnut-deep md:h-full">
          <AnimatePresence mode="wait">
            <motion.div key={reel.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <FullReel reel={reel} muted={muted} onMuted={setMuted} />
            </motion.div>
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/45 text-ivory backdrop-blur-sm transition-colors hover:bg-black/60"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden>
              <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" />
              {muted ? <path d="m16 9.5 5 5m0-5-5 5" /> : <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />}
            </svg>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-paper/90 text-ink md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.3} aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {/* details */}
        <div className="flex min-h-0 flex-col">
          <div className="hidden items-center justify-between border-b border-line px-6 py-5 md:flex md:px-8 md:py-6">
            <p className="eyebrow flex items-center gap-3 whitespace-nowrap">
              <span className="h-px w-8 shrink-0 bg-gold" />
              From the showroom
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="group hidden h-10 w-10 place-items-center rounded-full border border-line transition-colors duration-500 hover:border-ink md:grid"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" fill="none" stroke="currentColor" strokeWidth={1.3} aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-7 md:px-8 md:py-10">
            <h3 className="font-display text-2xl italic leading-snug text-ink md:text-3xl">{reel.caption}</h3>
            <p className="mt-2 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-taupe">
              {reel.length} · {reel.credit ?? "Showroom tour"}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-body">{reel.note}</p>
            <p className="mt-8 border-t border-line pt-6 text-[0.6rem] font-medium uppercase tracking-[0.3em] text-taupe">Seen in this reel</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {cats.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/collections/?c=${c.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center rounded-full border border-line px-4 py-2 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between border-t border-line px-6 py-4 md:px-8">
            <a href={STORE.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs text-body transition-colors hover:text-ink">
              <InstagramGlyph />
              {STORE.instagramHandle}
            </a>
            <span className="font-display text-sm text-gold">
              {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[0.65rem] font-medium uppercase tracking-[0.24em] md:px-8">
            <button type="button" onClick={() => step(-1)} className="inline-flex items-center gap-2 transition-opacity hover:opacity-60">
              <Arrow dir={-1} /> Previous
            </button>
            <button type="button" onClick={() => step(1)} className="inline-flex items-center gap-2 transition-opacity hover:opacity-60">
              Next <Arrow />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
