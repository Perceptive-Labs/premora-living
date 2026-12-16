"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Product } from "@/lib/products";
import { categoryBySlug } from "@/lib/products";
import { formatPrice } from "@/lib/site";
import { toggleShortlist, useShortlist } from "@/lib/shortlist";
import { HeartIcon } from "./Header";

export function ShortlistButton({ slug, variant = "icon" }: { slug: string; variant?: "icon" | "full" }) {
  const list = useShortlist();
  const saved = list.includes(slug);
  if (variant === "full") {
    return (
      <button
        onClick={() => toggleShortlist(slug)}
        aria-pressed={saved}
        className={`group flex w-full items-center justify-center gap-3 rounded-full border px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.26em] transition-colors duration-500 ${
          saved ? "border-gold bg-gold/10 text-gold-deep" : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-ivory"
        }`}
      >
        <HeartIcon filled={saved} className="h-4 w-4 transition-transform duration-500 group-active:scale-125" />
        {saved ? "Saved to your shortlist" : "Add to shortlist"}
      </button>
    );
  }
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleShortlist(slug);
      }}
      aria-pressed={saved}
      aria-label={saved ? "Remove from shortlist" : "Add to shortlist"}
      className={`grid h-10 w-10 place-items-center rounded-full backdrop-blur-md transition-all duration-500 active:scale-90 ${
        saved ? "bg-paper text-gold-deep" : "bg-paper/70 text-ink hover:bg-paper"
      }`}
    >
      <HeartIcon filled={saved} className="h-4 w-4" />
    </button>
  );
}

export function ProductCard({ p, index = 0, className = "" }: { p: Product; index?: number; className?: string }) {
  const cat = categoryBySlug(p.category);
  return (
    <Link href={`/pieces/${p.slug}/`} className={`group block ${className}`} data-cursor="View">
      <div className="relative overflow-hidden rounded-t-[999px] rounded-b-sm bg-sand/50">
        <div className="aspect-[4/5]">
          <img
            src={p.image}
            alt={p.name}
            loading={index < 4 ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-[1.07]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/30 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">
          <ShortlistButton slug={p.slug} />
        </div>
        {p.isNew && (
          <span className="absolute left-1/2 top-[14%] -translate-x-1/2 rounded-full bg-paper/85 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.28em] text-gold-deep backdrop-blur">
            New
          </span>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow !text-[0.62rem]">{cat?.name}</p>
          <h3 className="mt-2 text-xl leading-snug transition-colors duration-500 group-hover:text-gold-deep">{p.name}</h3>
        </div>
        <p className="shrink-0 pt-6 text-sm tracking-wide text-ink">{formatPrice(p.price)}</p>
      </div>
      <div className="mt-4 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-x-100" />
    </Link>
  );
}

/** Image that drifts against the scroll inside its frame. */
export function Parallax({
  src,
  alt = "",
  className = "",
  strength = 12,
  imgClassName = "",
}: {
  src: string;
  alt?: string;
  className?: string;
  strength?: number;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale: 1 + (strength * 2.4) / 100 }}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

/** A paragraph whose words light up one by one as it scrolls through the screen. */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const gold = children.startsWith("*");
  const word = gold ? children.slice(1) : children;
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }} className={gold ? "text-gold italic" : ""}>
        {word}
      </motion.span>
    </span>
  );
}

/** Headline whose lines rise out of a mask when it scrolls into view. Lines are split on "|". */
export function RevealTitle({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}) {
  return (
    <Tag className={className} data-reveal-lines>
      {text.split("|").map((line, i) => (
        <span key={i} className="line-mask">
          <span style={{ "--d": delay + i * 110 } as React.CSSProperties} dangerouslySetInnerHTML={{ __html: line }} />
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-4 whitespace-nowrap ${className}`}>
      <span className="h-px w-10 shrink-0 bg-gold" />
      {children}
    </p>
  );
}

export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.26em] ${light ? "text-ivory" : "text-ink"}`}
    >
      <span className="link-draw pb-1">{children}</span>
      <span
        className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-500 group-hover:translate-x-1 ${
          light ? "border-ivory/30 group-hover:bg-ivory group-hover:text-ink" : "border-ink/20 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.2} aria-hidden>
          <path d="M4 12h15m-5-6 6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
