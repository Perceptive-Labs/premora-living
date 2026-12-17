import type { CategorySlug } from "./products";

/**
 * Showroom reels for the "On Instagram" section on the home page.
 *
 * Files live in public/videos/reels/ (originals in media-src/reels/):
 *   reel-N.mp4          the full reel with sound, played in the viewer (loaded only when opened)
 *   reel-N-preview.mp4  a 6 s silent loop for the tile
 *   reel-N.jpg          poster (first frame of the preview)
 * `caption` describes what the 6 s preview shows; `categories` are the collections visible in the full reel.
 */
export type Reel = {
  id: string;
  caption: string;
  note: string;
  length: string;
  categories: CategorySlug[];
  credit?: string;
};

export const REELS: Reel[] = [
  {
    id: "reel-1",
    caption: "Marble tables and the clock wall",
    note: "From the lit-up entrance to the last aisle: marble tables, the clock and lighting wall, wall art, botanicals, vases and laughing Buddhas.",
    length: "1:16",
    categories: ["centre-tables", "clocks", "lighting", "botanicals", "objets"],
  },
  {
    id: "reel-2",
    caption: "Blossoms, blooms and greens",
    note: "Rugs laid out on the floor, cherry blossom stems, potted greens, bedding and cushions, framed paintings, coloured glass and big statement clocks.",
    length: "0:25",
    categories: ["rugs", "botanicals", "soft-furnishings", "vases", "clocks"],
  },
  {
    id: "reel-3",
    caption: "From the clock wall to the art wall",
    note: "A gilded tiger to start, stacked ceramic totems, marble centre tables, a full wall of clocks, abstract and framed art, poufs, embroidered cushions and one very large owl.",
    length: "0:44",
    categories: ["sculpture", "centre-tables", "clocks", "photo-frames", "soft-furnishings"],
  },
  {
    id: "reel-4",
    caption: "Wall art, vases and a creator's picks",
    note: "Vases and wall plates, Buddha figures and bonsai, the wall-art corner, crystal trees, flowering plants, rugs and bedsheets, filmed on a visit to the store.",
    length: "0:49",
    categories: ["vases", "sculpture", "botanicals", "rugs", "soft-furnishings"],
    credit: "@creative_decorart",
  },
  {
    id: "reel-5",
    caption: "Sculpted walls, embroidered cushions",
    note: "A slower, cinematic tour: lit display shelves, wall sculptures, embroidered cushions, laughing Buddhas, flowering plants and the store front at night.",
    length: "0:48",
    categories: ["objets", "sculpture", "soft-furnishings", "botanicals", "clocks"],
  },
];

export const reelVideo = (r: Reel) => `/videos/reels/${r.id}.mp4`;
export const reelPreview = (r: Reel) => `/videos/reels/${r.id}-preview.mp4`;
export const reelPoster = (r: Reel) => `/videos/reels/${r.id}.jpg`;
