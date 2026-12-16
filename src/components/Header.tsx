"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./Logo";
import { NAV, STORE, whatsappLink } from "@/lib/site";
import { CATEGORIES } from "@/lib/products";
import { useShortlist } from "@/lib/shortlist";

const MENU = [
  { href: "/", label: "Home", image: "/images/scenes/living-fireplace.jpg" },
  { href: "/collections/", label: "Collections", image: "/images/products/vase-neutral-set.jpg" },
  { href: "/story/", label: "Our Story", image: "/images/scenes/showroom-plinths.jpg" },
  { href: "/visit/", label: "Visit the Showroom", image: "/images/scenes/showroom-clock-wall.jpg" },
  { href: "/shortlist/", label: "Your Shortlist", image: "/images/products/candle-brass-lit.jpg" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const shortlist = useShortlist();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- close the menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-700 ease-[var(--ease-lux)] ${
          hidden && !open ? "-translate-y-full" : ""
        } ${scrolled && !open ? "bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : ""}`}
      >
        <div className="mx-auto grid h-20 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 md:h-24 md:px-10">
          <div className="flex items-center gap-8">
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className={`group flex items-center gap-3 ${open ? "text-ivory" : "text-ink"}`}
            >
              <span className="relative block h-3 w-7">
                <span className={`absolute left-0 top-0 h-px w-7 bg-current transition-transform duration-500 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute left-0 top-3 h-px bg-current transition-all duration-500 ${open ? "-translate-y-1.5 -rotate-45 w-7" : "w-4 group-hover:w-7"}`} />
              </span>
              <span className="hidden text-[0.7rem] font-medium uppercase tracking-[0.3em] sm:inline">{open ? "Close" : "Menu"}</span>
            </button>
            <nav className={`hidden items-center gap-7 lg:flex ${open ? "invisible" : ""}`}>
              {NAV.slice(0, 2).map((n) => (
                <Link key={n.href} href={n.href} className="link-draw text-[0.72rem] font-medium uppercase tracking-[0.24em] text-ink/80 hover:text-ink">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <Logo tone={open ? "light" : "dark"} />
          <div className="flex items-center justify-end gap-5 md:gap-7">
            <Link
              href="/shortlist/"
              aria-label={`Shortlist, ${shortlist.length} pieces`}
              className={`relative flex items-center gap-2 ${open ? "text-ivory" : "text-ink"}`}
            >
              <HeartIcon filled={shortlist.length > 0} />
              <span className="hidden text-[0.7rem] font-medium uppercase tracking-[0.24em] md:inline">Shortlist</span>
              {shortlist.length > 0 && (
                <span className="absolute -right-2.5 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-medium text-white md:static md:h-5 md:min-w-5">
                  {shortlist.length}
                </span>
              )}
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className={`hidden rounded-full border px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors duration-500 md:inline-block ${
                open ? "border-ivory/30 text-ivory hover:bg-ivory hover:text-ink" : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-ivory"
              }`}
            >
              Enquire
            </a>
          </div>
        </div>
      </header>

      <AnimatePresence>{open && <MenuOverlay />}</AnimatePresence>
    </>
  );
}

function MenuOverlay() {
  const [active, setActive] = useState(0);
  return (
    <motion.div
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-40 overflow-y-auto bg-walnut-deep text-ivory"
      data-lenis-prevent
    >
      <div className="mx-auto grid min-h-full max-w-[1600px] gap-10 px-5 pb-10 pt-28 md:px-10 md:pt-36 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col justify-between gap-12">
          <ul>
            {MENU.map((m, i) => (
              <li key={m.href} className="overflow-hidden">
                <motion.div
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.35 + i * 0.07, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={m.href}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex items-baseline gap-5 py-1.5 md:gap-8"
                  >
                    <span className="w-8 font-sans text-xs tracking-[0.2em] text-gold-light/50">0{i + 1}</span>
                    <span
                      className={`font-display text-4xl leading-tight transition-all duration-700 ease-[var(--ease-lux)] sm:text-5xl md:text-6xl xl:text-7xl ${
                        active === i ? "translate-x-3 italic text-gold-light" : "text-ivory/90"
                      }`}
                    >
                      {m.label}
                    </span>
                  </Link>
                </motion.div>
              </li>
            ))}
          </ul>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid gap-8 border-t border-line-light pt-8 text-sm sm:grid-cols-3"
          >
            <div>
              <p className="eyebrow !text-gold-light/60">Showroom</p>
              <p className="mt-3 leading-relaxed text-ivory/80">{STORE.address.join(", ")}</p>
            </div>
            <div>
              <p className="eyebrow !text-gold-light/60">Call</p>
              <a href={STORE.phoneHref} className="link-draw mt-3 inline-block text-ivory/80">
                {STORE.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="eyebrow !text-gold-light/60">Follow</p>
              <a href={STORE.instagram} target="_blank" rel="noreferrer" className="link-draw mt-3 inline-block text-ivory/80">
                {STORE.instagramHandle}
              </a>
            </div>
          </motion.div>
        </div>
        <div className="relative hidden lg:block">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="arch relative mx-auto aspect-[3/4] max-h-[70vh] overflow-hidden"
          >
            <AnimatePresence mode="popLayout">
              <motion.img
                key={MENU[active].image}
                src={MENU[active].image}
                alt=""
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/50 to-transparent" />
          </motion.div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {CATEGORIES.slice(0, 6).map((c) => (
              <Link
                key={c.slug}
                href={`/collections/?c=${c.slug}`}
                className="link-draw text-[0.68rem] uppercase tracking-[0.24em] text-ivory/60 hover:text-gold-light"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function HeartIcon({ filled = false, className = "h-[18px] w-[18px]" }: { filled?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.2} aria-hidden>
      <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
    </svg>
  );
}
