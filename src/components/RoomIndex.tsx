"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, productsIn } from "@/lib/products";
import { ROOM_ITEMS, ROOM_SIZE, type RoomShape } from "@/lib/room";
import { ArrowLink, Eyebrow, RevealTitle } from "./ui";

const SKETCH = "/images/scenes/room-sketch.jpg";
const COLOUR = "/images/scenes/room-color.jpg";
const { w: W, h: H } = ROOM_SIZE;

function Shape({ s, ...rest }: { s: RoomShape } & React.SVGProps<SVGPolygonElement & SVGEllipseElement>) {
  if ("poly" in s) return <polygon points={s.poly} {...rest} />;
  const [cx, cy, rx, ry] = s.ellipse;
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} {...rest} />;
}

const TOUR_MS = 3200;

/**
 * "Step into the room": an architect's sketch of a living room. One piece at a time is painted back into
 * full colour and traced in gold: a slow self-guided tour while the room is in view, or whichever piece the
 * visitor points at. Clicking a piece opens its collection.
 */
export function RoomIndex() {
  const router = useRouter();
  const [tour, setTour] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const active = hover ?? tour;
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The tour moves on by itself while the room is on screen and nobody is pointing at anything.
  useEffect(() => {
    if (!inView || hover !== null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setTour((a) => (a + 1) % ROOM_ITEMS.length), TOUR_MS);
    return () => clearTimeout(t);
  }, [tour, inView, hover]);

  const enter = (i: number) => setHover(i);
  const leave = (i: number) => {
    setHover(null);
    setTour(i); // carry on from the piece the visitor last looked at
  };

  return (
    <section className="bg-ivory py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:flex-wrap md:items-end md:justify-between md:text-left">
          <div className="w-full md:w-auto">
            <Eyebrow>An interactive room</Eyebrow>
            <RevealTitle text="Step into the room.|<em class='text-gold'>Watch it come alive.</em>" className="mt-6 text-5xl leading-[1.02] md:text-7xl" />
            <p data-reveal className="mx-auto mt-6 max-w-md md:mx-0 text-sm leading-relaxed text-ink/60 md:text-base">
              <span className="hidden md:inline">Point at any piece to bring it to colour, then click to explore it.</span>
              <span className="md:hidden">Tap a gold point to explore that piece.</span>
            </p>
          </div>
          <div data-reveal>
            <ArrowLink href="/collections/">View all {PRODUCTS.length} pieces</ArrowLink>
          </div>
        </div>

        <div ref={stage} className="mx-auto mt-14 max-w-[1400px] lg:mt-20">
            <figure className="relative">
              <div className="relative rounded-[3px] bg-paper p-2.5 shadow-[0_1px_0_rgb(22_18_15/0.04),0_30px_70px_-30px_rgb(34_24_16/0.35)] md:p-4">
                <div className="relative overflow-hidden ring-1 ring-gold/30" style={{ aspectRatio: `${W} / ${H}` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={SKETCH}
                    alt="An architect's sketch of a living room furnished with Premora Living pieces"
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
                    style={{ opacity: 0.82 }}
                  />
                  <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
                    <defs>
                      <filter id="room-feather" x="-10%" y="-10%" width="120%" height="120%">
                        <feGaussianBlur stdDeviation="5" />
                      </filter>
                      <filter id="room-glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="10" result="b" />
                        <feMerge>
                          <feMergeNode in="b" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      {ROOM_ITEMS.map((it, i) => (
                        <mask key={it.category} id={`room-m-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                          <g fill="#fff" filter="url(#room-feather)">
                            {it.shapes.map((s, k) => (
                              <Shape key={k} s={s} />
                            ))}
                          </g>
                        </mask>
                      ))}
                    </defs>

                    {/* colour, one layer per item */}
                    {ROOM_ITEMS.map((it, i) => (
                      <image
                        key={it.category}
                        href={COLOUR}
                        width={W}
                        height={H}
                        mask={`url(#room-m-${i})`}
                        preserveAspectRatio="none"
                        style={{
                          opacity: active === i ? 1 : 0,
                          transition: "opacity 900ms cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                      />
                    ))}

                    {/* gold trace that draws around the active item (not around foliage, where a line would look crude) */}
                    {ROOM_ITEMS.map((it, i) =>
                      it.category === "botanicals" ? null : (
                        <g key={it.category} filter="url(#room-glow)" style={{ opacity: active === i ? 1 : 0, transition: "opacity 600ms" }}>
                          {it.shapes.map((s, k) => (
                            <Shape
                              key={`${k}-${active === i}`}
                              s={s}
                              fill="none"
                              stroke="#d9bc84"
                              strokeWidth={2}
                              strokeLinejoin="round"
                              vectorEffect="non-scaling-stroke"
                              pathLength={1}
                              strokeDasharray={1}
                              className={active === i ? "room-trace" : ""}
                            />
                          ))}
                        </g>
                      ),
                    )}

                    {/* hover targets */}
                    {ROOM_ITEMS.map((it, i) => (
                      <g
                        key={it.category}
                        className="cursor-pointer"
                        fill="transparent"
                        onMouseEnter={() => enter(i)}
                        onMouseLeave={() => leave(i)}
                        onClick={() => router.push(`/collections/?c=${it.category}`)}
                      >
                        {it.shapes.map((s, k) => (
                          <Shape key={k} s={s} />
                        ))}
                      </g>
                    ))}
                  </svg>

                  {/* markers */}
                  {ROOM_ITEMS.flatMap((it, i) => {
                    const on = active === i;
                    return it.pins.map(([x, y], k) => (
                      <span
                        key={`${it.category}-${k}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${Math.min(97, Math.max(2.5, (x / W) * 100))}%`, top: `${Math.min(95, (y / H) * 100)}%` }}
                        onMouseEnter={() => enter(i)}
                        onMouseLeave={() => leave(i)}
                      >
                        <Link
                          href={`/collections/?c=${it.category}`}
                          aria-label={it.label}
                          aria-hidden={k > 0 || undefined}
                          tabIndex={k > 0 ? -1 : undefined}
                          className="grid h-7 w-7 place-items-center"
                        >
                          <span
                            className={`rounded-full transition-all duration-500 ease-[var(--ease-lux)] ${
                              on ? "h-3.5 w-3.5 bg-gold shadow-[0_0_0_5px_rgb(251_248_243/0.85),0_0_0_6px_rgb(184_146_90/0.5)]" : "h-2 w-2 bg-gold/70 shadow-[0_0_0_3px_rgb(251_248_243/0.7)]"
                            }`}
                          />
                        </Link>
                      </span>
                    ));
                  })}

                  {/* corner registration marks */}
                  {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "left-2 bottom-2 border-l border-b", "right-2 bottom-2 border-r border-b"].map((c) => (
                    <span key={c} className={`pointer-events-none absolute h-4 w-4 border-gold/60 ${c}`} />
                  ))}
                </div>
              </div>
              <figcaption className="mt-4 flex items-end justify-between gap-6 border-b border-line pb-4">
                <div>
                  <p className="text-[0.58rem] font-medium uppercase tracking-[0.3em] text-taupe">Plate I · The living room</p>
                  <div className="mt-2 flex items-baseline gap-3 overflow-hidden pb-1.5">
                    <span className="font-display text-sm text-gold">{String(active + 1).padStart(2, "0")}</span>
                    <span key={active} className="room-caption font-display text-2xl leading-none text-ink md:text-3xl">
                      {ROOM_ITEMS[active].label}
                    </span>
                    <span className="hidden text-[0.62rem] uppercase tracking-[0.24em] text-taupe sm:inline">
                      {productsIn(ROOM_ITEMS[active].category).length} pieces
                    </span>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-3">
                  <div className="flex gap-1.5" role="tablist" aria-label="Pieces in the room">
                    {ROOM_ITEMS.map((it, i) => (
                      <button
                        key={it.category}
                        type="button"
                        role="tab"
                        aria-selected={active === i}
                        aria-label={it.label}
                        onClick={() => {
                          setHover(null);
                          setTour(i);
                        }}
                        className="group grid h-5 place-items-center"
                      >
                        <span
                          className={`block h-px transition-all duration-500 ease-[var(--ease-lux)] ${
                            active === i ? "w-7 bg-gold" : "w-3 bg-ink/20 group-hover:bg-ink/50"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <Link
                    href={`/collections/?c=${ROOM_ITEMS[active].category}`}
                    className="link-draw pb-1 text-[0.65rem] font-medium uppercase tracking-[0.26em] text-gold-deep"
                  >
                    Explore →
                  </Link>
                </div>
              </figcaption>
            </figure>
        </div>
      </div>
    </section>
  );
}
