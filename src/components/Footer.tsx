/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { STORE, whatsappLink } from "@/lib/site";
import { CATEGORIES } from "@/lib/products";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-walnut-deep text-ivory/70">
      <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div data-reveal>
            <p className="eyebrow !text-gold-light/60">The showroom is open</p>
            <h2 className="mt-6 max-w-2xl text-5xl leading-[1.02] !text-ivory md:text-7xl">
              Come and see it <em className="text-gold">in the light.</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ivory/60">
              Every piece here is on our floor in Ahmedabad. Walk in, take your time, and we&apos;ll help you style it at home.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="bg-gold rounded-full px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-walnut-deep transition-[filter] duration-500 hover:brightness-110"
              >
                Chat on WhatsApp
              </a>
              <a
                href={STORE.phoneHref}
                className="rounded-full border border-ivory/25 px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-ivory transition-colors duration-500 hover:bg-ivory hover:text-ink"
              >
                Call {STORE.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 text-sm" data-reveal style={{ "--d": 150 } as React.CSSProperties}>
            <div>
              <p className="eyebrow !text-gold-light/60">Collections</p>
              <ul className="mt-5 space-y-3">
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/collections/?c=${c.slug}`} className="link-draw hover:text-ivory">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-9">
              <div>
                <p className="eyebrow !text-gold-light/60">Visit</p>
                <address className="mt-5 not-italic leading-relaxed">
                  {STORE.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a href={STORE.maps} target="_blank" rel="noreferrer" className="link-draw mt-3 inline-block text-gold-light">
                  Get directions
                </a>
              </div>
              <div>
                <p className="eyebrow !text-gold-light/60">Elsewhere</p>
                <ul className="mt-5 space-y-3">
                  <li><a href={STORE.instagram} target="_blank" rel="noreferrer" className="link-draw hover:text-ivory">Instagram</a></li>
                  <li><Link href="/story/" className="link-draw hover:text-ivory">Our Story</Link></li>
                  <li><Link href="/shortlist/" className="link-draw hover:text-ivory">Your Shortlist</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="rule-gold mt-24 opacity-40" />
        <div className="relative flex items-end justify-between gap-6 py-10">
          <p
            className="pointer-events-none select-none font-display text-[19vw] leading-[0.8] tracking-[-0.04em] text-gold text-gold-shimmer pb-[0.06em] opacity-55 md:text-[15vw]"
            aria-hidden
          >
            Premora
          </p>
          <img src="/brand/logo-light.png" alt="" className="mb-2 h-16 w-auto opacity-90 md:h-24" />
        </div>
        <div className="flex flex-col gap-2 border-t border-line-light py-6 text-xs text-ivory/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {STORE.legalName}, Ahmedabad.</p>
          <p>Prices are indicative showroom prices. Pieces are available to view and buy in store.</p>
        </div>
      </div>
    </footer>
  );
}
