import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, categoryBySlug, productBySlug, related } from "@/lib/products";
import { formatPrice } from "@/lib/site";
import { ZoomImage } from "@/components/ZoomImage";
import { ArrowLink, ProductCard, RevealTitle, ShortlistButton } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

const css = (v: Record<string, number>) => v as React.CSSProperties;

export default async function PiecePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const cat = categoryBySlug(p.category)!;
  const idx = PRODUCTS.indexOf(p);
  const prev = PRODUCTS[(idx - 1 + PRODUCTS.length) % PRODUCTS.length];
  const next = PRODUCTS[(idx + 1) % PRODUCTS.length];

  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-24 pt-32 md:px-10 md:pt-36">
        <nav className="hero-in flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.24em] text-taupe" aria-label="Breadcrumb">
          <Link href="/collections/" className="link-draw hover:text-ink">Collections</Link>
          <span className="h-px w-4 bg-gold" />
          <Link href={`/collections/?c=${cat.slug}`} className="link-draw hover:text-ink">{cat.name}</Link>
          <span className="h-px w-4 bg-gold" />
          <span className="text-ink">{p.name}</span>
        </nav>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="relative">
            <ZoomImage src={p.image} alt={p.name} />
            {p.isNew && (
              <span className="absolute left-6 top-[20%] rounded-full bg-paper/90 px-4 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold-deep backdrop-blur">
                New arrival
              </span>
            )}
          </div>

          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="hero-in eyebrow" style={css({ "--d": 100 })}>{cat.name}</p>
            <h1 className="hero-in mt-5 text-5xl leading-[1.02] md:text-6xl" style={css({ "--d": 180 })}>
              {p.name}
            </h1>
            <p className="hero-in mt-6 text-2xl tracking-wide text-ink" style={css({ "--d": 260 })}>
              {formatPrice(p.price)}
              <span className="ml-3 align-middle text-xs uppercase tracking-[0.2em] text-taupe">Showroom price</span>
            </p>
            <div className="hero-in rule-gold my-8" style={css({ "--d": 320 })} />
            <p className="hero-in text-lg leading-relaxed" style={css({ "--d": 380 })}>
              {p.description}
            </p>

            <dl className="hero-in mt-10 divide-y divide-line border-y border-line text-sm" style={css({ "--d": 460 })}>
              {[
                ["Material", p.material],
                ["Dimensions", p.dimensions],
                ["Finish", p.finish],
                ["Suits", p.rooms.join(" · ")],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8rem_1fr] py-4">
                  <dt className="eyebrow pt-0.5 !text-[0.62rem]">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="hero-in mt-10" style={css({ "--d": 540 })}>
              <ShortlistButton slug={p.slug} variant="full" />
              <p className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-taupe">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth={1.3} aria-hidden>
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                On display at our Ahmedabad showroom. Save it to your shortlist and bring the list when you visit.
              </p>
            </div>

            <details className="hero-in group mt-10 border-t border-line pt-6" style={css({ "--d": 600 })}>
              <summary className="flex cursor-pointer list-none items-center justify-between text-[0.7rem] font-medium uppercase tracking-[0.24em] text-ink">
                Care
                <span className="text-lg font-light transition-transform duration-500 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed">
                Dust with a soft, dry cloth. Keep metals away from moisture and polish brass occasionally with a gentle cleaner. Avoid
                harsh chemicals on glazes and lacquered finishes.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <RevealTitle text="Pieces that sit|<em class='text-gold'>well beside it</em>" className="text-4xl leading-[1.04] md:text-6xl" />
            <div data-reveal>
              <ArrowLink href={`/collections/?c=${cat.slug}`}>More {cat.name.toLowerCase()}</ArrowLink>
            </div>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-8">
            {related(p).map((r, i) => (
              <div key={r.slug} data-reveal style={css({ "--d": i * 90 })}>
                <ProductCard p={r} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="grid border-t border-line md:grid-cols-2" aria-label="More pieces">
        {[
          { label: "Previous piece", item: prev },
          { label: "Next piece", item: next },
        ].map(({ label, item }, i) => (
          <Link
            key={label}
            href={`/pieces/${item.slug}/`}
            className={`group flex items-center gap-6 px-5 py-10 transition-colors duration-500 hover:bg-ivory md:px-10 ${i ? "md:flex-row-reverse md:text-right md:border-l md:border-line" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" className="arch-sm h-24 w-20 object-cover transition-transform duration-700 group-hover:scale-105" />
            <span>
              <span className="eyebrow block !text-[0.6rem]">{label}</span>
              <span className="mt-2 block font-display text-2xl text-ink transition-colors group-hover:text-gold-deep">{item.name}</span>
            </span>
          </Link>
        ))}
      </nav>
    </>
  );
}
