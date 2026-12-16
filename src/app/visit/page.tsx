import type { Metadata } from "next";
import { STORE, whatsappLink } from "@/lib/site";
import { Parallax, RevealTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Visit the Showroom",
  description: "Visit Premora Living Decor near H3 World, Ahmedabad. Call +91 97149 34644 or message us on WhatsApp.",
};

const css = (v: Record<string, number>) => v as React.CSSProperties;

export default function VisitPage() {
  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-20 pt-40 md:px-10 md:pt-48">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <p className="hero-in eyebrow flex items-center gap-4"><span className="h-px w-10 bg-gold" /> Visit the showroom</p>
            <h1 className="mt-8 text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.98]">
              <span className="line-mask"><span className="hero-in" style={css({ "--d": 100 })}>Near H3 World,</span></span>
              <span className="line-mask"><span className="hero-in" style={css({ "--d": 200 })}><em className="text-gold">Ahmedabad.</em></span></span>
            </h1>
            <p className="hero-in mt-8 max-w-md text-lg leading-relaxed" style={css({ "--d": 350 })}>
              Everything on this site is on our floor. Call ahead or send us a message, and we&apos;ll keep the pieces you like ready
              for you.
            </p>

            <div className="hero-in mt-12 divide-y divide-line border-y border-line" style={css({ "--d": 450 })}>
              {[
                { k: "Address", v: STORE.address.join(", "), href: STORE.maps, cta: "Directions" },
                { k: "Phone", v: STORE.phoneDisplay, href: STORE.phoneHref, cta: "Call" },
                { k: "WhatsApp", v: STORE.phoneDisplay, href: whatsappLink("Hello Premora Living, I'd like to plan a visit to the showroom."), cta: "Message" },
                { k: "Instagram", v: STORE.instagramHandle, href: STORE.instagram, cta: "Follow" },
              ].map((r) => (
                <a
                  key={r.k}
                  href={r.href}
                  target={r.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group grid grid-cols-[7rem_1fr_auto] items-center gap-4 py-6 transition-colors duration-500 hover:bg-ivory md:px-4"
                >
                  <span className="eyebrow !text-[0.62rem]">{r.k}</span>
                  <span className="font-display text-xl text-ink">{r.v}</span>
                  <span className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.24em] text-gold-deep">
                    {r.cta}
                    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={1.2} aria-hidden>
                      <path d="M4 12h15m-5-6 6 6-6 6" />
                    </svg>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="hero-curtain arch relative min-h-[520px] overflow-hidden bg-sand" style={css({ "--d": 200 })}>
            <iframe
              title="Premora Living Decor on Google Maps"
              src={STORE.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 [filter:sepia(0.35)_saturate(0.7)_contrast(1.02)]"
            />
          </div>
        </div>
      </section>

      <section className="bg-walnut-deep py-28 text-ivory md:py-36">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <RevealTitle text="A look around|<em class='text-gold'>the floor</em>" className="text-5xl leading-[1.02] !text-ivory md:text-7xl" />
          <div className="mt-16 grid gap-4 md:grid-cols-[1.4fr_1fr_1fr] md:gap-6">
            {[
              { src: "/images/scenes/showroom-plinths.jpg", alt: "Vases, lamps and a globe on sand plinths", cls: "aspect-[4/3] md:aspect-auto md:row-span-1" },
              { src: "/images/scenes/showroom-clock-wall.jpg", alt: "The clock wall and marble tables", cls: "arch aspect-[3/4]" },
              { src: "/images/scenes/showroom-floor.jpg", alt: "Shelving, cushions and botanicals", cls: "aspect-[3/4] md:mt-20" },
            ].map((im, i) => (
              <div key={im.src} data-curtain className={`overflow-hidden rounded-sm ${im.cls}`} style={css({ "--d": i * 120 })}>
                <div className="h-full w-full">
                  <Parallax src={im.src} alt={im.alt} className="h-full min-h-[320px] w-full" strength={8} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
