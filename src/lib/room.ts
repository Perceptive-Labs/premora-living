import type { CategorySlug } from "./products";

/**
 * Hotspots for the sketch-to-colour room (images/scenes/room-*.jpg, 2000 × 1125).
 * Shapes are in image pixels: "x,y x,y …" polygons or [cx, cy, rx, ry] ellipses.
 * `pins` are where the gold markers sit (one per object; the frames are a pair).
 */
export type RoomShape = { poly: string } | { ellipse: [number, number, number, number] };
export type RoomItem = { category: CategorySlug; label: string; pins: [number, number][]; shapes: RoomShape[] };

export const ROOM_SIZE = { w: 2000, h: 1125 } as const;

export const ROOM_ITEMS: RoomItem[] = [
  {
    category: "clocks",
    label: "Wall Clocks",
    pins: [[538, 330]],
    shapes: [{ ellipse: [538, 330, 124, 124] }],
  },
  {
    category: "mirrors",
    label: "Mirrors",
    pins: [[171, 329]],
    shapes: [{ ellipse: [171, 329, 131, 131] }],
  },
  {
    category: "photo-frames",
    label: "Photo Frames",
    pins: [[907, 420], [1220, 420]],
    shapes: [{ poly: "783,242 1031,242 1031,599 783,599" }, { poly: "1098,242 1343,242 1343,599 1098,599" }],
  },
  {
    category: "lighting",
    label: "Lighting",
    pins: [[538, 610]],
    shapes: [
      { poly: "453,543 623,543 623,672 580,674 596,705 600,740 590,772 566,796 510,796 487,772 478,740 482,705 498,674 453,672" },
    ],
  },
  {
    category: "side-tables",
    label: "Side Tables",
    pins: [[545, 880]],
    shapes: [{ poly: "438,792 653,792 653,819 637,819 635,996 607,996 607,946 493,946 493,996 446,996 446,819 438,819" }],
  },
  {
    category: "centre-tables",
    label: "Centre Tables",
    pins: [[1130, 1060]],
    shapes: [{ poly: "880,962 1381,962 1419,1038 1419,1125 842,1125 842,1038" }],
  },
  {
    category: "rugs",
    label: "Rugs",
    pins: [[640, 1085]],
    shapes: [{ poly: "376,1125 468,1040 846,1040 842,1125 1419,1125 1419,1044 1692,1042 1722,1125" }],
  },
  {
    category: "vases",
    label: "Vases & Urns",
    pins: [[1155, 925]],
    shapes: [
      { poly: "128,514 166,514 178,536 181,600 173,622 120,622 113,600 115,536" },
      { ellipse: [211, 603, 25, 20] },
      { poly: "1134,842 1178,842 1174,860 1188,905 1190,990 1120,990 1121,905 1138,860" },
    ],
  },
  {
    category: "botanicals",
    label: "Botanicals",
    pins: [[1745, 470]],
    shapes: [
      { poly: "1580,350 1700,248 1840,232 1960,282 1992,330 1952,442 1884,522 1832,602 1792,682 1778,822 1744,822 1734,694 1700,692 1640,682 1560,642 1510,542 1518,430" },
      { poly: "1072,700 1118,688 1150,658 1202,660 1186,722 1166,800 1152,842 1134,842 1110,780 1066,742" },
      { poly: "80,452 120,420 148,348 162,350 170,408 212,404 206,442 170,470 166,514 128,514 100,504 84,490" },
    ],
  },
  {
    category: "soft-furnishings",
    label: "Soft Furnishings",
    pins: [[1300, 805]],
    shapes: [
      { poly: "700,740 860,698 866,726 822,836 760,836 712,772" },
      { poly: "784,736 946,714 972,800 956,842 808,846" },
      { poly: "1198,750 1396,764 1392,870 1194,842" },
      { poly: "1310,690 1456,688 1450,762 1414,806 1396,764 1320,756" },
      { poly: "1198,722 1330,712 1326,760 1198,752" },
      { poly: "640,794 700,780 790,822 852,860 834,892 760,884 705,848 680,822 655,824" },
      { poly: "626,860 655,824 664,1050 628,1046" },
      { poly: "1860,790 1990,758 2000,770 2000,936 1880,930 1858,900" },
    ],
  },
];
