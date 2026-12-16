"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";

/** Product image that magnifies under the pointer (fine pointers only). */
export function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState("50% 50%");
  const [zoom, setZoom] = useState(false);
  return (
    <div
      ref={ref}
      className="hero-curtain relative aspect-[4/5] overflow-hidden rounded-t-[999px] bg-sand"
      data-cursor={zoom ? undefined : "Zoom"}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
      }}
      onMouseEnter={() => setZoom(true)}
      onMouseLeave={() => setZoom(false)}
    >
      <img
        src={src}
        alt={alt}
        style={{ transformOrigin: origin }}
        className={`h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-lux)] ${zoom ? "scale-[1.8]" : "scale-100"}`}
      />
    </div>
  );
}
