import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Intro } from "@/components/Intro";
import { Motion } from "@/components/Motion";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Premora Living | Home Decor Showroom in Ahmedabad", template: "%s | Premora Living" },
  description:
    "Premora Living is a home decor showroom in Ahmedabad: wall clocks, vases, lighting, sculpture, mirrors, candlelight and soft furnishings, chosen piece by piece.",
  icons: { icon: "/brand/logo.png" },
};

export const viewport: Viewport = { themeColor: "#fbf8f3" };

// Decides before first paint whether the intro plays (once per browser session).
const introScript = `try{if(!sessionStorage.getItem('pl-intro')){document.documentElement.classList.add('intro');sessionStorage.setItem('pl-intro','1');setTimeout(function(){document.documentElement.classList.add('intro-done')},3500)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${bodoni.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <Intro />
        <Motion />
        <Header />
        <main>{children}</main>
        <Footer />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
