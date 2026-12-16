"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Site-wide motion: Lenis smooth scrolling, the scroll-reveal observer (re-armed on every page)
 * and the gallery cursor. Everything degrades to plain scrolling and visible content.
 */
export function Motion() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.085, wheelMultiplier: 0.9 });
    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page: jump to the top and reveal its content as it scrolls in.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    if (!("IntersectionObserver" in window)) return;
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown]),[data-curtain]:not([data-shown]),[data-reveal-lines]:not([data-shown])"),
    );
    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.setAttribute("data-shown", "");
    }
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-shown", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return <Cursor />;
}

/** A single gold dot in place of the system pointer; it swells softly over anything clickable. */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- enabling depends on the device
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      if (dot.current) dot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      setVisible(true);
      const t = e.target as HTMLElement | null;
      setHovering(!!t?.closest("a,button,[role=button],input,select,label,summary"));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;
  return (
    <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[95]" aria-hidden>
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,opacity,box-shadow] duration-300 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        } ${
          hovering
            ? "h-6 w-6 bg-gold/30 shadow-[0_0_0_1px_rgb(184_146_90/0.7)]"
            : "h-2.5 w-2.5 bg-gold shadow-[0_0_0_1.5px_rgb(251_248_243/0.85)]"
        }`}
      />
    </div>
  );
}
