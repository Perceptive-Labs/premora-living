"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { CATEGORIES, FEATURED, PRODUCTS, ROOMS, productsIn, type Room } from "@/lib/products";
import { STORE, formatPrice, whatsappLink } from "@/lib/site";
import { ArrowLink, Eyebrow, Parallax, ProductCard, RevealTitle, ScrollText } from "./ui";

const css = (v: Record<string, number | string>) => v as React.CSSProperties;

/* ---------------------------------------------------------------- Hero */

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const archScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const smallY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-paper pt-28 md:pt-32">
      {/* soft sand glow behind the arch */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[70vw] w-[70vw] rounded-full bg-sand/60 blur-3xl md:h-[50vw] md:w-[50vw]" />
      <div className="relative mx-auto grid max-w-[1600px] items-center gap-12 px-5 pb-16 md:px-10 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <motion.div style={{ y: textY }} className="relative z-10">
          <p className="hero-in eyebrow flex items-center gap-4" style={css({ "--d": 0 })}>
            <span className="h-px w-10 bg-gold" /> Home Decor Showroom Â· Ahmedabad
          </p>
          <h1 className="mt-8 text-[clamp(2.9rem,5.8vw,6.4rem)] leading-[0.98]">
            <span className="line-mask"><span className="hero-in" style={css({ "--d": 100 })}>Unique pieces.</span></span>
            <span className="line-mask"><span className="hero-in" style={css({ "--d": 200 })}>One place.</span></span>
            <span className="line-mask">
              <span className="hero-in" style={css({ "--d": 300 })}>
                <em className="text-gold text-gold-shimmer pr-2">Better prices.</em>
              </span>
            </span>
          </h1>
          <ul className="hero-in mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-body" style={css({ "--d": 450 })}>
            {["Unique collections", "Every decor need", "Prices you won't find elsewhere"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                {t}
              </li>
            ))}
          </ul>
          <div className="hero-in mt-10 flex flex-wrap items-center gap-8" style={css({ "--d": 600 })}>
            <ArrowLink href="/collections/">Explore the collection</ArrowLink>
            <Link href="/visit/" className="link-draw text-[0.72rem] font-medium uppercase tracking-[0.26em] text-taupe hover:text-ink">
              Visit the showroom
            </Link>
          </div>
        </motion.div>

        <div className="relative mx-auto w-full max-w-[560px] lg:mr-0">
          <HeroShowcase scale={archScale} imgY={imgY} cardY={smallY} />
          {/* rotating seal */}
          <div className="hero-in absolute -right-2 top-[8%] md:-right-10" style={css({ "--d": 1100 })}>
            <Seal />
          </div>
        </div>
      </div>
      <div className="hero-in absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex" style={css({ "--d": 1300 })}>
        <span className="text-[0.6rem] uppercase tracking-[0.4em] text-taupe">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}

const SHOWCASE = [
  "aurelia-open-frame-clock",
  "lune-ring-vase",
  "kiri-column-lamp",
  "versailles-gilt-mirror",
  "swan-arc-sculpture",
  "indigo-bud-vase",
  "deepa-brass-stand",
]
  .map((slug) => PRODUCTS.find((p) => p.slug === slug))
  .filter((p): p is (typeof PRODUCTS)[number] => !!p);
const SHOWCASE_MS = 3800;

/** The hero arch: single pieces crossfading one after another, with the floating card naming the piece and its price. */
function HeroShowcase({ scale, imgY, cardY }: { scale: MotionValue<number>; imgY: MotionValue<string>; cardY: MotionValue<string> }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % SHOWCASE.length), SHOWCASE_MS);
    return () => window.clearTimeout(t);
  }, [i, paused]);
  const p = SHOWCASE[i];
  const cat = CATEGORIES.find((c) => c.slug === p.category);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <motion.div style={{ scale }} className="hero-curtain arch relative aspect-[4/5] overflow-hidden bg-sand">
        <Link href={`/pieces/${p.slug}/`} aria-label={`View ${p.name}`} className="absolute inset-0">
          <motion.div style={{ y: imgY }} className="absolute inset-0 h-[112%]">
            {SHOWCASE.map((s, n) => (
              <img
                key={s.slug}
                src={s.image}
                alt={n === i ? s.name : ""}
                loading={n < 2 ? "eager" : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1600ms] ease-[var(--ease-lux)] ${
                  n === i ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                }`}
              />
            ))}
          </motion.div>
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-walnut-deep/25 to-transparent" />
        </Link>
      </motion.div>

      {/* floating card, synced to the piece */}
      <motion.div style={{ y: cardY }} className="absolute -bottom-2 -left-4 w-[44%] md:-left-16 md:w-[40%]">
        <div className="hero-in rounded-sm bg-paper/95 p-4 shadow-[0_30px_60px_-20px_rgb(34_24_16/0.35)] backdrop-blur" style={css({ "--d": 900 })}>
          <AnimatePresence mode="wait">
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="eyebrow !text-[0.58rem]">{cat?.name}</p>
              <Link href={`/pieces/${p.slug}/`} className="mt-2 block font-display text-lg leading-tight text-ink hover:text-gold-deep md:text-xl">
                {p.name}
              </Link>
              <div className="relative mt-3 flex items-center justify-between pt-3">
                <span className="absolute inset-x-0 top-0 h-px bg-line">
                  <span
                    key={`${i}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-gold"
                    style={paused ? { width: "100%" } : { animation: `showcase-fill ${SHOWCASE_MS}ms linear forwards` }}
                  />
                </span>
                <span className="text-sm tracking-wide text-ink">{formatPrice(p.price)}</span>
                <span className="font-display text-xs text-gold">
                  {String(i + 1).padStart(2, "0")} / {String(SHOWCASE.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
      <style>{`@keyframes showcase-fill{from{width:0}to{width:100%}}`}</style>
    </div>
  );
}

function Seal() {
  return (
    <div className="relative grid h-32 w-32 place-items-center md:h-40 md:w-40">
      <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow text-ink">
        <defs>
          <path id="seal" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-sans text-[13px] uppercase" style={{ letterSpacing: "0.3em" }}>
          <textPath href="#seal">Premora Living Â· Home Decor Â· Ahmedabad Â·</textPath>
        </text>
      </svg>
      <div className="grid h-16 w-16 place-items-center rounded-full bg-paper shadow-[0_10px_30px_-10px_rgb(34_24_16/0.3)] md:h-20 md:w-20">
        <img src="/brand/logo.png" alt="" className="h-10 w-auto md:h-12" />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Marquee */

export function CategoryMarquee() {
  const items = [...CATEGORIES, ...CATEGORIES];
  return (
    <div className="relative overflow-hidden border-y border-line bg-ivory py-7">
      <div className="flex w-max animate-marquee items-center">
        {items.map((c, i) => (
          <Link key={i} href={`/collections/?c=${c.slug}`} className="group flex items-center">
            <span className="px-10 font-display text-3xl italic text-ink/80 transition-colors duration-500 group-hover:text-gold-deep md:text-4xl">
              {c.name}
            </span>
            <span className="h-2 w-2 rotate-45 bg-gold/70" />
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Statement */

export function Statement() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-32 md:px-10 md:py-48">
      <div className="grid gap-12 lg:grid-cols-[0.35fr_1fr]">
        <div data-reveal>
          <Eyebrow>Our way</Eyebrow>
        </div>
        <div>
          <ScrollText
            className="font-display text-[clamp(1.9rem,3.6vw,3.6rem)] leading-[1.18] text-ink"
            text="*Unique pieces, a *wide range and *fair prices, all under one roof in Ahmedabad."
          />
          <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
            {[
              ["Unique collections", "Pieces you won't see everywhere."],
              ["Wide range", "Every decor need, one showroom."],
              ["Fair pricing", "Premium looks, honest prices."],
            ].map(([t, d], i) => (
              <div key={t} data-reveal className="text-center sm:text-left" style={css({ "--d": i * 120 })}>
                <p className="font-display text-sm text-gold">0{i + 1}</p>
                <h3 className="mt-3 text-2xl">{t}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed sm:mx-0">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Signature pieces (manual rail) */

export function SignaturePieces() {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 40) * (window.innerWidth >= 768 ? 2 : 1), behavior: "smooth" });
  };

  return (
    <section className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto mb-10 flex w-full max-w-[1600px] flex-col items-center gap-8 px-5 text-center md:flex-row md:items-end md:justify-between md:gap-6 md:px-10 md:text-left">
        <div className="w-full min-w-0 md:w-auto">
          <Eyebrow>Signature pieces</Eyebrow>
          <RevealTitle text="The pieces our clients|<em class='text-gold'>ask for by name</em>" className="mt-6 text-4xl leading-[1.04] md:text-6xl" />
        </div>
        <div className="flex shrink-0 gap-3" data-reveal>
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              onClick={() => go(d)}
              disabled={d === -1 ? edge.start : edge.end}
              aria-label={d === -1 ? "Previous pieces" : "Next pieces"}
              className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 text-ink transition-all duration-500 hover:border-ink hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
            >
              <svg viewBox="0 0 24 24" className={`h-4 w-4 ${d === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.2} aria-hidden>
                <path d="M4 12h15m-5-6 6 6-6 6" />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div
        ref={track}
        onScroll={update}
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 md:scroll-px-10 md:gap-10 md:px-10"
      >
        {FEATURED.map((p, i) => (
          <div key={p.slug} data-card className="w-[72vw] shrink-0 snap-start sm:w-[44vw] md:w-[min(22vw,40vh)] md:min-w-[260px]">
            <p className="mb-4 font-display text-sm text-gold">{String(i + 1).padStart(2, "0")}</p>
            <ProductCard p={p} index={i} />
          </div>
        ))}
        <div className="flex w-[60vw] shrink-0 snap-start items-center justify-center md:w-[22vw]">
          <ArrowLink href="/collections/">See everything</ArrowLink>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- The clock wall (real showroom) */

export function ClockWall() {
  return (
    <section className="relative overflow-hidden bg-walnut text-ivory">
      <div className="mx-auto grid max-w-[1600px] items-center gap-16 px-5 py-28 md:px-10 md:py-40 lg:grid-cols-2">
        <div className="relative">
          <div data-curtain className="arch mx-auto aspect-[3/4] w-full max-w-md">
            <div className="h-full w-full">
              <Parallax src="/images/scenes/showroom-clock-wall.jpg" alt="The clock wall at the Premora Living showroom" className="h-full w-full" />
            </div>
          </div>
          <div className="absolute -bottom-8 right-0 hidden w-44 md:block lg:right-4" data-reveal style={css({ "--d": 300 })}>
            <img src="/images/products/clock-brass.jpg" alt="" className="aspect-square w-full rounded-full object-cover ring-8 ring-walnut" />
          </div>
        </div>
        <div>
          <p className="eyebrow flex items-center gap-4 !text-gold-light/70">
            <span className="h-px w-10 bg-gold" /> Inside the showroom
          </p>
          <RevealTitle text="A whole wall|<em class='text-gold'>of time</em>" className="mt-6 text-5xl leading-[1.02] !text-ivory md:text-7xl" />
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ivory/70" data-reveal>
            Our clock wall is the first thing most visitors stop at: open-frame brass, station classics, copper rims and quiet
            minimal dials, all hung together so you can find the one that suits your wall.
          </p>
          <div className="mt-12 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-sm bg-line-light" data-reveal>
            {productsIn("clocks").slice(0, 4).map((p) => (
              <Link key={p.slug} href={`/pieces/${p.slug}/`} className="group flex items-center gap-3 bg-walnut p-4 transition-colors duration-500 hover:bg-walnut-deep">
                <img src={p.image} alt="" className="h-12 w-12 rounded-full object-cover" />
                <span>
                  <span className="block font-display text-sm text-ivory group-hover:text-gold-light">{p.name}</span>
                  <span className="text-xs text-ivory/50">{formatPrice(p.price)}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-12" data-reveal>
            <ArrowLink href="/collections/?c=clocks" light>
              Browse wall clocks
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Shop by room */

const ROOM_SCENES: Record<Room, { image: string; line: string }> = {
  Living: { image: "/images/scenes/living-brown-white.jpg", line: "Layered, warm and made for long evenings." },
  Bedroom: { image: "/images/scenes/living-window.jpg", line: "Soft light, quiet colour, a little luxury." },
  Dining: { image: "/images/scenes/dining-emerald.jpg", line: "Candlelight, brass and a table worth lingering at." },
  Entryway: { image: "/images/scenes/porcelain-chandelier.jpg", line: "The first impression, done properly." },
  Study: { image: "/images/scenes/vases-wood.jpg", line: "Objects that keep you company while you work." },
};

export function ShopByRoom() {
  const [room, setRoom] = useState<Room>("Living");
  const items = PRODUCTS.filter((p) => p.rooms.includes(room)).slice(0, 4);
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <Eyebrow>Styled by room</Eyebrow>
          <RevealTitle text="Begin with the room,|<em class='text-gold'>not the shelf</em>" className="mt-6 text-4xl leading-[1.04] md:text-6xl" />
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Rooms">
          {ROOMS.map((r) => (
            <button
              key={r}
              role="tab"
              aria-selected={room === r}
              onClick={() => setRoom(r)}
              className={`relative rounded-full px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors duration-500 ${
                room === r ? "text-ivory" : "text-ink/70 hover:text-ink"
              }`}
            >
              {room === r && (
                <motion.span layoutId="room-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
              )}
              <span className="relative">{r}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sand lg:aspect-auto lg:min-h-[640px]">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={room}
              src={ROOM_SCENES[room].image}
              alt={`${room} styled with Premora Living pieces`}
              initial={{ clipPath: "inset(0 0 0 100%)", scale: 1.1 }}
              animate={{ clipPath: "inset(0 0 0 0%)", scale: 1 }}
              exit={{ opacity: 0.6 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-walnut-deep/70 to-transparent p-8 pt-24">
            <AnimatePresence mode="wait">
              <motion.p
                key={room}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5 }}
                className="font-display text-2xl italic text-ivory md:text-3xl"
              >
                {ROOM_SCENES[room].line}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => (
              <motion.div
                key={room + p.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard p={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Showroom + visit */

export function Showroom() {
  return (
    <section className="relative overflow-hidden bg-ivory py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Visit us</Eyebrow>
            <RevealTitle text="Step into|<em class='text-gold'>the showroom</em>" className="mt-6 text-5xl leading-[1.02] md:text-7xl" />
            <p className="mt-8 max-w-md text-lg leading-relaxed" data-reveal>
              Marble, brass and soft light across a floor made for wandering. Bring a photo of your room and we&apos;ll help you
              pick pieces that belong in it.
            </p>
            <dl className="mt-12 grid max-w-md gap-6 border-t border-line pt-8 text-sm" data-reveal>
              <div className="grid grid-cols-[7rem_1fr]">
                <dt className="eyebrow pt-0.5">Address</dt>
                <dd className="text-ink">{STORE.address.join(", ")}</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr]">
                <dt className="eyebrow pt-0.5">Call</dt>
                <dd><a href={STORE.phoneHref} className="link-draw text-ink">{STORE.phoneDisplay}</a></dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr]">
                <dt className="eyebrow pt-0.5">Instagram</dt>
                <dd><a href={STORE.instagram} target="_blank" rel="noreferrer" className="link-draw text-ink">{STORE.instagramHandle}</a></dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-4" data-reveal>
              <a href={STORE.maps} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-7 py-4 text-[0.7rem] font-medium uppercase tracking-[0.26em] text-ivory transition-colors duration-500 hover:bg-walnut">
                Get directions
              </a>
              <a href={whatsappLink("Hello Premora Living, I'd like to plan a visit to the showroom.")} target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 px-7 py-4 text-[0.7rem] font-medium uppercase tracking-[0.26em] text-ink transition-colors duration-500 hover:border-ink">
                Plan a visit on WhatsApp
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div data-curtain className="arch col-span-2 aspect-[16/11]">
              <div className="h-full w-full">
                <Parallax src="/images/scenes/showroom-plinths.jpg" alt="Vases and lamps on plinths at the showroom" className="h-full w-full" strength={8} />
              </div>
            </div>
            <div data-curtain className="aspect-[3/4] rounded-sm" style={css({ "--d": 100 })}>
              <div className="h-full w-full">
                <Parallax src="/images/scenes/showroom-floor.jpg" alt="The showroom floor with shelving and botanicals" className="h-full w-full" strength={10} />
              </div>
            </div>
            <div data-curtain className="mt-16 aspect-[3/4] rounded-sm" style={css({ "--d": 200 })}>
              <div className="h-full w-full">
                <Parallax src="/images/scenes/showroom-clock-wall.jpg" alt="Marble tables and the clock wall" className="h-full w-full" strength={10} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Instagram band */

export function InstagramBand() {
  const imgs = PRODUCTS.filter((_, i) => i % 3 === 0).map((p) => p.image);
  const row = [...imgs, ...imgs];
  return (
    <section className="overflow-hidden bg-paper py-24 md:py-32">
      <div className="mx-auto mb-12 flex max-w-[1600px] flex-wrap items-end justify-between gap-6 px-5 md:px-10">
        <RevealTitle text="Follow the floor|<em class='text-gold'>as it changes</em>" className="text-4xl leading-[1.04] md:text-6xl" />
        <a href={STORE.instagram} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-ink" data-reveal>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.3} aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
          </svg>
          <span className="link-draw">{STORE.instagramHandle}</span>
        </a>
      </div>
      <a href={STORE.instagram} target="_blank" rel="noreferrer" className="block" data-cursor="Follow">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {row.map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" className={`h-64 w-52 object-cover md:h-80 md:w-64 ${i % 2 ? "mt-10 rounded-sm" : "arch-sm"}`} />
          ))}
        </div>
      </a>
    </section>
  );
}
