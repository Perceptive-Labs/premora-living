/**
 * Reels for the "Seen in their homes" section on the home page.
 *
 * MVP: these are free Pexels stock clips (public/videos/reels/), compressed to 720×1280, silent, ≤ 8 s.
 * To use real client reels, drop `<name>.mp4` + a `<name>.jpg` poster into public/videos/reels/
 * and edit this list. `product` is the slug of the piece the reel features (see lib/products.ts).
 */
export type Reel = { id: string; caption: string; product: string };

export const REELS: Reel[] = [
  { id: "styling-amphora", caption: "Placing the Alba, just so", product: "alba-amphora" },
  { id: "pampas-candle", caption: "Pampas, one candle, done", product: "teak-tray-styling-set" },
  { id: "lamp-glow", caption: "The seven o'clock glow", product: "ananas-ceramic-lamp" },
  { id: "urli-evening", caption: "An urli for the evening", product: "deepa-brass-stand" },
  { id: "dried-stems", caption: "Dried stems, glass light", product: "dune-collection" },
  { id: "slow-flame", caption: "Slow flame, slower evenings", product: "brass-chamberstick" },
  { id: "living-room", caption: "Where the room gathers", product: "luna-oval-centre-table" },
];

export const reelVideo = (r: Reel) => `/videos/reels/${r.id}.mp4`;
export const reelPoster = (r: Reel) => `/videos/reels/${r.id}.jpg`;
