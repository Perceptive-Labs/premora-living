"use client";

import { AnimatePresence, motion } from "motion/react";
import { PRODUCTS } from "@/lib/products";
import { formatPrice, whatsappLink } from "@/lib/site";
import { clearShortlist, useShortlist } from "@/lib/shortlist";
import { ArrowLink, ProductCard } from "./ui";

export function ShortlistView() {
  const slugs = useShortlist();
  const items = PRODUCTS.filter((p) => slugs.includes(p.slug));
  const total = items.reduce((s, p) => s + p.price, 0);
  const message =
    "Hello Premora Living, I'd like to see these pieces at the showroom:\n" +
    items.map((p) => `• ${p.name} (${formatPrice(p.price)})`).join("\n");

  return (
    <section className="mx-auto min-h-[80vh] max-w-[1600px] px-5 pb-28 pt-40 md:px-10 md:pt-48">
      <p className="eyebrow flex items-center gap-4"><span className="h-px w-10 bg-gold" /> Your shortlist</p>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
        <h1 className="text-6xl leading-none md:text-8xl">
          {items.length ? <>Pieces you <em className="text-gold">loved</em></> : <>Nothing saved <em className="text-gold">yet</em></>}
        </h1>
        {items.length > 0 && (
          <div className="text-right">
            <p className="eyebrow">{items.length} {items.length === 1 ? "piece" : "pieces"} · indicative total</p>
            <p className="mt-2 font-display text-4xl text-ink">{formatPrice(total)}</p>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-16 max-w-md">
          <p className="text-lg leading-relaxed">
            Tap the heart on any piece to keep it here. Your shortlist stays in this browser, ready to share with us before you visit.
          </p>
          <div className="mt-10">
            <ArrowLink href="/collections/">Browse the collection</ArrowLink>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-12 flex flex-col gap-6 rounded-sm border border-line bg-ivory p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <p className="max-w-xl leading-relaxed">
              Send this list to the showroom and we&apos;ll keep the pieces ready for your visit. There is no online checkout. Every
              piece is seen, and bought, in person.
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noreferrer"
                className="bg-gold rounded-full px-7 py-4 text-[0.7rem] font-medium uppercase tracking-[0.26em] text-walnut-deep transition-[filter] hover:brightness-110"
              >
                Share on WhatsApp
              </a>
              <button
                onClick={clearShortlist}
                className="rounded-full border border-ink/20 px-7 py-4 text-[0.7rem] font-medium uppercase tracking-[0.26em] text-ink transition-colors hover:border-ink"
              >
                Clear
              </button>
            </div>
          </div>
          <motion.div layout className="mt-16 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProductCard p={p} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </section>
  );
}
