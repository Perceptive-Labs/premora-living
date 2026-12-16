/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ArrowLink, Eyebrow, Parallax, RevealTitle, ScrollText } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Premora Living is a home decor showroom in Ahmedabad for people who furnish slowly and choose pieces with weight and craft.",
};

const css = (v: Record<string, number>) => v as React.CSSProperties;

const PRINCIPLES = [
  { t: "The material comes first", d: "Brass that ages, glazes that pool, wood that warms with time. We choose pieces by how they are made before how they look in a photo.", img: "/images/products/candle-gold-white.jpg" },
  { t: "Seen together, never alone", d: "Our floor is styled in vignettes, with lamps beside vessels beside mirrors, so you can judge a piece in company, as it will live at home.", img: "/images/scenes/showroom-plinths.jpg" },
  { t: "Help without hurry", d: "Bring a photo, a measurement or just a feeling. We will walk the floor with you and suggest pieces that belong in your room.", img: "/images/scenes/showroom-floor.jpg" },
];

export default function StoryPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 md:pt-48">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <p className="hero-in eyebrow flex items-center gap-4"><span className="h-px w-10 bg-gold" /> Our story</p>
          <h1 className="mt-8 max-w-5xl text-[clamp(3rem,7vw,7rem)] leading-[0.98]">
            <span className="line-mask"><span className="hero-in" style={css({ "--d": 100 })}>A showroom for</span></span>
            <span className="line-mask"><span className="hero-in" style={css({ "--d": 200 })}>people who <em className="text-gold">furnish slowly.</em></span></span>
          </h1>
        </div>
        <div className="hero-curtain mt-16 h-[60vh] md:h-[85vh]" style={css({ "--d": 300 })}>
          <Parallax src="/images/scenes/porcelain-chandelier.jpg" alt="Porcelain vases and a crystal chandelier" className="h-full w-full" strength={10} />
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-32 md:px-10 md:py-44">
        <div className="grid gap-12 lg:grid-cols-[0.35fr_1fr]">
          <Eyebrow>Where we began</Eyebrow>
          <ScrollText
            className="font-display text-[clamp(1.8rem,3.4vw,3.3rem)] leading-[1.2] text-ink"
            text="Premora Living started with a simple belief: a home should feel *gathered over time, not bought in an afternoon. So we built a showroom in Ahmedabad where clocks, vessels, lamps and sculptural pieces could be seen, touched and *lived with before they come home with you."
          />
        </div>
      </section>

      <section className="bg-ivory py-28 md:py-40">
        <div className="mx-auto max-w-[1600px] space-y-28 px-5 md:space-y-40 md:px-10">
          {PRINCIPLES.map((p, i) => (
            <div key={p.t} className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-24 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div data-curtain className={`${i % 2 ? "rounded-sm" : "arch"} aspect-[4/5] w-full max-w-xl ${i % 2 ? "lg:ml-auto" : ""}`}>
                <div className="h-full w-full">
                  <Parallax src={p.img} alt="" className="h-full w-full" strength={9} />
                </div>
              </div>
              <div>
                <p className="font-display text-7xl text-gold md:text-8xl" data-reveal>0{i + 1}</p>
                <RevealTitle text={p.t} className="mt-6 text-4xl leading-[1.05] md:text-5xl" />
                <p className="mt-6 max-w-md text-lg leading-relaxed" data-reveal>{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-[1600px] flex-col items-center px-5 py-32 text-center md:px-10 md:py-44">
        <img src="/brand/logo.png" alt="" className="h-24 w-auto" data-reveal />
        <RevealTitle text="Come and see it|<em class='text-gold'>for yourself</em>" className="mt-10 text-5xl leading-[1.02] md:text-7xl" />
        <div className="mt-12 flex flex-wrap justify-center gap-10" data-reveal>
          <ArrowLink href="/visit/">Plan your visit</ArrowLink>
          <ArrowLink href="/collections/">Browse the collection</ArrowLink>
        </div>
      </section>
    </>
  );
}
