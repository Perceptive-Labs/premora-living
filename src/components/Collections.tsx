"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CATEGORIES, PRODUCTS, ROOMS, categoryBySlug, type Room } from "@/lib/products";
import { ProductCard } from "./ui";

const SORTS = {
  featured: "Curated order",
  new: "New arrivals",
  "price-asc": "Price, low to high",
  "price-desc": "Price, high to low",
} as const;
type Sort = keyof typeof SORTS;

export function Collections() {
  const params = useSearchParams();
  const router = useRouter();
  const cat = categoryBySlug(params.get("c") ?? "")?.slug ?? null;
  const [room, setRoom] = useState<Room | null>(null);
  const [sort, setSort] = useState<Sort>("featured");

  const setCat = (slug: string | null) => {
    router.replace(slug ? `/collections/?c=${slug}` : "/collections/", { scroll: false });
  };

  const items = useMemo(() => {
    let list = PRODUCTS.filter((p) => (!cat || p.category === cat) && (!room || p.rooms.includes(room)));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "new") list = [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    if (sort === "featured") list = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return list;
  }, [cat, room, sort]);

  const active = cat ? categoryBySlug(cat) : null;

  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-12 pt-40 md:px-10 md:pt-48">
        <p className="eyebrow flex items-center gap-4">
          <span className="h-px w-10 bg-gold" /> The collection
        </p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <AnimatePresence mode="wait">
            <motion.h1
              key={active?.slug ?? "all"}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl leading-none md:text-8xl"
            >
              {active ? active.name : <>Every <em className="text-gold">piece</em></>}
            </motion.h1>
          </AnimatePresence>
          <p className="max-w-sm text-body">
            {active ? `${active.blurb}. ` : ""}Browse the pieces on our Ahmedabad floor. Prices shown are indicative showroom prices.
          </p>
        </div>
      </section>

      {/* filter bar */}
      <div className="sticky top-0 z-30 border-y border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-5 py-3.5 md:px-10 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
          <div className="no-scrollbar -mx-5 flex min-w-0 gap-1 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            {[{ slug: null, name: "All" }, ...CATEGORIES].map((c) => {
              const on = cat === c.slug;
              return (
                <button
                  key={c.slug ?? "all"}
                  onClick={() => setCat(c.slug)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${
                    on ? "text-ivory" : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {on && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 320, damping: 30 }} />}
                  <span className="relative">{c.name}</span>
                </button>
              );
            })}
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <FilterSelect id="room" label="Room" value={room ?? ""} onChange={(v) => setRoom((v || null) as Room | null)}>
              <option value="">Any room</option>
              {ROOMS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </FilterSelect>
            <FilterSelect id="sort" label="Sort" value={sort} onChange={(v) => setSort(v as Sort)}>
              {Object.entries(SORTS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </FilterSelect>
            <span className="hidden whitespace-nowrap pl-1 text-[0.68rem] uppercase leading-none tracking-[0.2em] text-taupe sm:inline">
              {items.length} pieces
            </span>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-20">
        <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.8, delay: Math.min(i, 8) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={i % 4 === 1 ? "md:translate-y-10" : ""}
              >
                <ProductCard p={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {items.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-display text-3xl italic text-ink">Nothing here for that room yet.</p>
            <button onClick={() => setRoom(null)} className="link-draw mt-6 text-[0.7rem] uppercase tracking-[0.24em] text-gold-deep">
              Show every room
            </button>
          </div>
        )}
      </section>
    </>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <label className="sr-only" htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 cursor-pointer appearance-none rounded-full border border-line bg-transparent pl-4 pr-9 text-[0.68rem] font-medium uppercase leading-none tracking-[0.2em] text-ink outline-none transition-colors hover:border-ink/40 focus-visible:border-gold"
      >
        {children}
      </select>
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-3.5 top-1/2 h-3 w-3 -translate-y-1/2 text-taupe" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
