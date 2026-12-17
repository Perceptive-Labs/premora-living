export type CategorySlug =
  | "clocks"
  | "vases"
  | "lighting"
  | "sculpture"
  | "mirrors"
  | "candlelight"
  | "botanicals"
  | "soft-furnishings"
  | "objets"
  | "rugs"
  | "centre-tables"
  | "side-tables"
  | "photo-frames";

export type Room = "Living" | "Bedroom" | "Dining" | "Entryway" | "Study";

export type Category = { slug: CategorySlug; name: string; blurb: string; cover: string };

export const CATEGORIES: Category[] = [
  { slug: "clocks", name: "Wall Clocks", blurb: "Time, kept beautifully", cover: "clock-brass" },
  { slug: "vases", name: "Vases & Urns", blurb: "Vessels with presence", cover: "vase-ivory" },
  { slug: "lighting", name: "Lighting", blurb: "A softer evening", cover: "lamp-wood-glow" },
  { slug: "sculpture", name: "Sculpture", blurb: "Form for its own sake", cover: "sculpt-metal" },
  { slug: "mirrors", name: "Mirrors", blurb: "Light, doubled", cover: "mirror-gold" },
  { slug: "candlelight", name: "Candlelight", blurb: "Brass, flame, ritual", cover: "candle-brass-lit" },
  { slug: "botanicals", name: "Botanicals", blurb: "Green that stays", cover: "plant-monstera" },
  { slug: "soft-furnishings", name: "Soft Furnishings", blurb: "Texture you can feel", cover: "cushion-stack" },
  { slug: "rugs", name: "Rugs", blurb: "The ground a room stands on", cover: "rug-ivory-persian" },
  { slug: "centre-tables", name: "Centre Tables", blurb: "Where a room gathers", cover: "ctable-oval-pedestal" },
  { slug: "side-tables", name: "Side Tables", blurb: "Small, and quietly essential", cover: "stable-nesting" },
  { slug: "photo-frames", name: "Photo Frames", blurb: "Stories for the walls", cover: "frame-gilt-wall" },
  { slug: "objets", name: "Objets", blurb: "The finishing line", cover: "objets-vase-black" },
];

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  image: string;
  material: string;
  dimensions: string;
  finish: string;
  rooms: Room[];
  description: string;
  featured?: boolean;
  isNew?: boolean;
};

type Row = [
  slug: string,
  name: string,
  category: CategorySlug,
  price: number,
  image: string,
  material: string,
  dimensions: string,
  finish: string,
  rooms: Room[],
  description: string,
  flags?: "featured" | "new" | "featured,new",
];

// Display catalogue for the showroom. Prices are indicative showroom prices in INR.
const ROWS: Row[] = [
  // Wall clocks
  ["aurelia-open-frame-clock", "Aurelia Open-Frame Clock", "clocks", 14500, "clock-brass", "Forged iron", "Ø 76 cm", "Antique brass", ["Living", "Dining"], "A skeletal Roman-numeral face in hand-finished antique brass. It reads as sculpture first and a clock second, and casts a lovely shadow on a plain wall.", "featured"],
  ["halo-copper-rim-clock", "Halo Copper-Rim Clock", "clocks", 6900, "clock-silver", "Spun copper, glass", "Ø 40 cm", "Brushed copper", ["Study", "Bedroom"], "A whisper-thin copper rim around a clean ivory dial. Silent sweep movement, so it sits happily in a bedroom or study."],
  ["meridian-classic-clock", "Meridian Classic Clock", "clocks", 3800, "clock-analog", "Powder-coated steel", "Ø 35 cm", "Matte black", ["Study", "Living"], "The well-proportioned everyday clock: crisp numerals, a slim black bezel and a coral seconds hand for a flicker of colour."],
  ["noir-station-clock", "Noir Station Clock", "clocks", 5200, "clock-black", "Steel, mineral glass", "Ø 45 cm", "Gloss black", ["Living", "Entryway"], "Inspired by old railway clocks, with a deep domed case and an inset thermometer and hygrometer.", "new"],
  ["atelier-square-clock", "Atelier Square Clock", "clocks", 7400, "clock-white", "Brushed steel", "40 × 40 cm", "Satin steel", ["Study", "Entryway"], "A square steel frame with bold baton markers. Architectural and calm on tile, concrete or panelled walls."],

  // Vases & urns
  ["lune-ring-vase", "Lune Ring Vase", "vases", 3200, "vase-ivory", "Stoneware", "H 26 cm", "Sand matte glaze", ["Living", "Bedroom"], "A sculptural ring in warm sand stoneware. Hold a single stem of pampas or leave it beautifully empty.", "featured"],
  ["terra-trio", "Terra Trio, set of 3", "vases", 6800, "vase-clay-trio", "Hand-thrown clay", "H 18 / 22 / 26 cm", "Raw terracotta", ["Living", "Dining"], "Three hand-thrown vessels with gently irregular rims. Group them on a console or scatter them along a shelf."],
  ["dune-collection", "Dune Collection, set of 6", "vases", 11900, "vase-neutral-set", "Ceramic, mixed glazes", "H 12 – 48 cm", "Ivory, sand, gold", ["Living", "Entryway"], "A considered family of six: ribbed, crackled, tall and squat, all in the same quiet palette.", "featured"],
  ["alba-amphora", "Alba Amphora", "vases", 5600, "vase-white", "Ceramic", "H 38 cm", "Chalk-white matte", ["Entryway", "Living"], "A generous classical amphora in chalk white. Fill it with branches for drama on a plinth or console."],
  ["indigo-bud-vase", "Indigo Bud Vase", "vases", 4200, "vase-cobalt", "Glazed stoneware", "H 32 cm", "Reactive indigo", ["Bedroom", "Study"], "A slender neck rising from a teardrop base, finished in a reactive glaze that pools deep blue."],
  ["jaipur-ginger-jar", "Jaipur Lidded Ginger Jar", "vases", 8900, "vase-blue-white", "Hand-painted porcelain", "H 34 cm", "Multicolour glaze", ["Living", "Dining"], "Birds, blooms and peacock blues on a classic lidded jar, painted by hand. A collector's piece for a sideboard.", "new"],
  ["blush-ruffle-vase", "Blush Ruffle Vase", "vases", 2600, "vase-blush", "Ceramic", "H 16 cm", "Blush gloss", ["Bedroom"], "A playful ruffled lip in powder pink. Small enough for a dressing table, charming with a few garden roses."],

  // Lighting
  ["ember-table-lamp", "Ember Table Lamp", "lighting", 9800, "lamp-black-brown", "Ceramic, cotton shade", "H 58 cm", "Smoked black, amber shade", ["Living", "Bedroom"], "A rounded smoke-black ceramic base beneath a warm amber shade. Switched on, it throws a pool of honeyed light.", "featured"],
  ["kiri-column-lamp", "Kiri Column Lamp", "lighting", 7600, "lamp-wood-glow", "Solid walnut, linen", "H 42 cm", "Oiled walnut", ["Bedroom", "Study"], "A turned walnut column with a straight linen drum. Minimal, warm and perfect in pairs by a bed.", "new"],
  ["scallop-mushroom-lamp", "Scallop Mushroom Lamp", "lighting", 6400, "lamp-nightstand", "Opal glass, brass", "H 36 cm", "Milk glass, brushed brass", ["Bedroom"], "A fluted opal-glass dome on a fine brass stem, with a soft, diffused glow for bedside reading."],
  ["ananas-ceramic-lamp", "Ananas Ceramic Lamp", "lighting", 8200, "lamp-wood-table", "Textured ceramic, linen", "H 52 cm", "Ivory crackle", ["Living", "Entryway"], "A pineapple-textured ceramic base, the old symbol of welcome, under a natural linen shade."],

  // Sculpture
  ["swan-arc-sculpture", "Swan Arc Sculpture", "sculpture", 12500, "sculpt-metal", "Cast aluminium", "H 44 cm", "Polished nickel", ["Living", "Study"], "Two mirrored curves meeting in a single sweep, poised on a black base. Quietly dramatic on a coffee table.", "featured"],
  ["ivory-bloom-urn", "Ivory Bloom on Brass Urn", "sculpture", 18900, "sculpt-bamboo", "Resin, brass", "H 62 cm", "Ivory, aged brass", ["Living", "Entryway"], "A carved ivory-toned bloom rising from a hammered brass urn. A statement for an entryway console.", "featured,new"],
  ["classical-bust-pair", "Classical Bust, pair", "sculpture", 9500, "sculpt-angel", "Cast stone", "H 30 cm each", "Chalk white", ["Study", "Living"], "Two classical busts on fluted pedestals. Bookend a shelf or flank a mirror for a gallery feel."],
  ["marwar-brass-horses", "Marwar Brass Horses", "sculpture", 15800, "sculpt-brass-horse", "Solid brass", "H 28 cm", "Hand-polished brass", ["Living", "Study"], "A pair of prancing brass horses cast in the Marwar tradition, with a deep, aged polish."],

  // Mirrors
  ["versailles-gilt-mirror", "Versailles Gilt Mirror", "mirrors", 21000, "mirror-gold", "Hand-carved wood, glass", "90 × 120 cm", "Gold leaf", ["Entryway", "Living"], "An ornate gilded frame with layered carving. It brings old-world grandeur to an entryway or above a console.", "featured"],
  ["filigree-round-mirror", "Filigree Round Mirror", "mirrors", 11800, "mirror-brass-round", "Cast metal, glass", "Ø 70 cm", "Burnished copper", ["Bedroom", "Entryway"], "A pierced filigree frame in burnished copper around a round mirror. Stunning on a dark wall.", "new"],
  ["heritage-carved-mirror", "Heritage Carved Mirror", "mirrors", 16400, "mirror-brown", "Carved wood, glass", "75 × 110 cm", "Dark antique gilt", ["Living", "Dining"], "A tall carved frame in dark antique gilt, with the weight and drama of a palace hallway."],
  ["rococo-gilt-mirror", "Rococo Gilt Mirror", "mirrors", 8900, "mirror-rococo", "Resin, glass", "50 × 72 cm", "Bright gilt", ["Bedroom", "Entryway"], "Scrolling rococo curves in bright gilt around a shaped mirror. Lovely above a dresser."],

  // Candlelight
  ["brass-taper-pair", "Brass Taper Pair", "candlelight", 3400, "candle-gold-white", "Solid brass", "H 28 cm", "Antique brass", ["Dining", "Living"], "Two tall brass candlesticks for tapers. The easiest way to dress the table for a festive dinner.", "new"],
  ["copper-tall-candlestick", "Copper Tall Candlestick", "candlelight", 4600, "candle-gold-wood", "Spun copper", "H 34 cm", "Burnished copper", ["Living", "Dining"], "A tall, waisted candlestick in warm burnished copper, with a wide drip tray."],
  ["deepa-brass-stand", "Deepa Brass Stand", "candlelight", 5200, "candle-brass-lit", "Solid brass", "H 34 cm", "Hand-polished brass", ["Living", "Entryway"], "A traditional brass stand with a modern line, made for festival evenings and every evening after.", "featured"],
  ["sterling-candlestick", "Sterling Candlestick", "candlelight", 3800, "candle-gold-white-2", "Silver-plated brass", "H 26 cm", "Polished silver", ["Dining"], "A classic silver candlestick with a turned stem. Pairs beautifully with ivory tapers."],
  ["brass-chamberstick", "Brass Chamberstick", "candlelight", 2200, "candle-silver", "Solid brass", "Ø 14 cm", "Polished brass", ["Bedroom"], "A small brass chamberstick with a ring handle, the old way to carry light to bed."],
  ["noir-pillar-stand", "Noir Pillar Stand", "candlelight", 2600, "candle-black", "Iron", "H 18 cm", "Matte black", ["Bedroom", "Living"], "A sculpted matte-black stand that makes a plain white pillar look considered."],

  // Botanicals
  ["pothos-ivory-planter", "Pothos in Ivory Planter", "botanicals", 3900, "plant-white-vase", "Faux botanical, ceramic", "H 34 cm", "Ivory, sage", ["Living", "Study"], "Trailing lifelike pothos in a smooth ivory planter. Green that never needs watering or sunlight."],
  ["monstera-terracotta", "Monstera in Terracotta", "botanicals", 6200, "plant-monstera", "Faux botanical, terracotta", "H 70 cm", "Natural terracotta", ["Living"], "A full, lifelike monstera in a warm terracotta planter. An instant jungle corner.", "featured"],
  ["planter-etagere-trio", "Planter Étagère Trio", "botanicals", 7800, "plant-blue-pot", "Metal stand, glazed ceramic", "H 110 cm", "Ivory, teal, terracotta", ["Living", "Entryway"], "A tiered stand with three glazed planters, styled with lifelike greens for an instant garden corner."],
  ["juniper-print-planter", "Juniper in Print Planter", "botanicals", 4100, "plant-bw-pot", "Faux botanical, ceramic", "H 40 cm", "Black and white", ["Study", "Living"], "A lifelike juniper in a graphic black-and-white planter. Calm, sculptural and zero upkeep."],

  // Soft furnishings
  ["damask-ivory-cushion", "Damask Ivory Cushion", "soft-furnishings", 2400, "cushion-floral", "Cotton, faux fur trim", "45 × 45 cm", "Ivory, pewter", ["Living", "Bedroom"], "A pewter damask motif printed on soft ivory cotton. Pair it with a faux fur throw for winter."],
  ["ochre-onyx-cushion-set", "Ochre & Onyx Cushions, set of 3", "soft-furnishings", 4900, "cushion-brown", "Velvet, bouclé, woven jute", "45 × 45 cm", "Ochre, black, tan", ["Living", "Bedroom"], "Mustard velvet, black bouclé and a woven tan square: three textures that make a plain sofa feel styled.", "featured"],
  ["ikat-chevron-set", "Ikat Chevron Cushions, set of 4", "soft-furnishings", 5600, "cushion-stack", "Handwoven cotton", "45 × 45 cm", "Saffron, rose, indigo", ["Living"], "Bold handwoven chevrons in festive saffron and rose. Colour for a neutral room, made in India.", "new"],

  // Rugs
  ["kashan-ivory-rug", "Kashan Ivory Rug", "rugs", 24500, "rug-ivory-persian", "Hand-knotted wool", "160 × 230 cm", "Ivory, madder red", ["Living", "Bedroom"], "A classic Kashan medallion on an ivory field, framed by a deep madder border. Soft underfoot and made to last generations.", "featured"],
  ["silverleaf-fringe-rug", "Silverleaf Fringe Rug", "rugs", 18900, "rug-rolled-silver", "Wool and viscose", "200 × 290 cm", "Silver grey, champagne", ["Living", "Dining"], "A traditional border pattern woven in silver and champagne, with a hand-knotted fringe and a gentle sheen.", "new"],
  ["indigo-block-dhurrie", "Indigo Block-Print Dhurrie", "rugs", 9800, "rug-indigo-dhurrie", "Flat-woven cotton", "150 × 240 cm", "Indigo, white", ["Living", "Study"], "A flat-woven dhurrie with hand-block motifs in deep indigo. Light, reversible and easy to live with."],
  ["crimson-diamond-rug", "Crimson Diamond Rug", "rugs", 16400, "rug-crimson-diamond", "Hand-knotted wool", "140 × 200 cm", "Crimson, ivory, navy", ["Living", "Entryway"], "A tribal diamond medallion in rich crimson. The warmest way to anchor a seating area or an entrance."],

  // Centre tables
  ["luna-oval-centre-table", "Luna Oval Centre Table", "centre-tables", 32500, "ctable-oval-pedestal", "Oak veneer, bronze base", "120 × 60 × 32 cm", "Natural oak, bronze", ["Living"], "A long, soft oval top floating on a sculpted bronze pedestal. Low and calm, made for a generous sofa.", "featured,new"],
  ["kaath-rustic-centre-table", "Kaath Rustic Centre Table", "centre-tables", 27800, "ctable-rustic", "Reclaimed solid wood", "110 × 60 × 38 cm", "Waxed natural", ["Living"], "Thick reclaimed planks with rounded edges and an open shelf below. Every knot and grain is different."],
  ["vitrine-glass-centre-table", "Vitrine Glass Centre Table", "centre-tables", 29900, "ctable-glass-walnut", "Walnut, steel, tempered glass", "100 × 60 × 42 cm", "Walnut, matte black", ["Living", "Study"], "A walnut drawer box inside a black steel and glass frame. Display your favourite books beneath the top."],

  // Side tables
  ["trio-nesting-tables", "Trio Nesting Tables", "side-tables", 12900, "stable-nesting", "Solid mango wood", "H 45 / 40 / 35 cm", "Honey", ["Living", "Bedroom"], "Three waterfall-edge tables that tuck inside each other. Pull one out for a cup of tea, or all three for guests.", "new"],
  ["reader-c-side-table", "Reader C Side Table", "side-tables", 9400, "stable-walnut-c", "Solid oak", "45 × 35 × 58 cm", "Walnut stain", ["Living", "Study"], "A C-shaped table that slides over the sofa arm, with a shelf for the books you are halfway through."],
  ["noir-pedestal-side-table", "Noir Pedestal Side Table", "side-tables", 11200, "stable-black-pedestal", "Lacquered MDF, steel base", "50 × 50 × 55 cm", "Gloss black", ["Living", "Bedroom"], "A glossy black top on a square pedestal. Sharp, graphic and perfect beside a pale sofa."],
  ["cubby-bedside-table", "Cubby Bedside Table", "side-tables", 7900, "stable-cubby", "Solid pine", "48 × 32 × 55 cm", "Weathered natural", ["Bedroom", "Study"], "Two open cubbies for books and baskets, on splayed mid-century legs. Simple and warm by a bed."],

  // Photo frames
  ["medici-gilt-frame", "Medici Gilt Frame", "photo-frames", 16800, "frame-gilt-wall", "Carved wood, gold leaf", "60 × 80 cm", "Antique gold", ["Living", "Entryway"], "A deeply carved gilt frame in the old-master manner. Hang it empty as a statement, or let it hold the one photograph that matters.", "new"],
  ["baroque-tabletop-frame", "Baroque Tabletop Frame", "photo-frames", 4200, "frame-gilt-table", "Cast resin, glass", "For 20 × 25 cm photos", "Aged gold", ["Living", "Bedroom"], "An ornate gold frame with an easel back, sized for a mantel, a console or a bedside table."],
  ["noir-gallery-set", "Noir Gallery Set of 4", "photo-frames", 7900, "frame-gallery-black", "Pine, glass, acid-free mounts", "4 frames, 30 × 40 to 40 × 30 cm", "Matte black", ["Living", "Study"], "Four slim black frames with white mounts, laid out to hang together as a ready-made gallery wall."],
  ["walnut-moulded-frame", "Walnut Moulded Frame", "photo-frames", 3600, "frame-walnut", "Solid wood, glass", "For 30 × 40 cm photos", "Walnut stain", ["Bedroom", "Study"], "A classic stepped moulding in a warm walnut stain. Quiet enough for any photograph, and for any wall."],

  // Objets
  ["monochrome-objets", "Monochrome Objets", "objets", 5400, "objets-vase-black", "Ceramic, resin", "H 14 – 30 cm", "Ivory, matte black", ["Living", "Study"], "A white ceramic vase with two black sculptural pieces, ready-styled for a shelf or coffee table."],
  ["teak-tray-styling-set", "Teak Tray Styling Set", "objets", 6700, "objets-tray", "Teak, ceramic, wax", "Tray 40 × 28 cm", "Natural", ["Living", "Dining"], "A teak tray with a candle, a small vessel and a sprig of green, so the coffee table is done in one move."],
];

export const PRODUCTS: Product[] = ROWS.map(([slug, name, category, price, image, material, dimensions, finish, rooms, description, flags]) => ({
  slug,
  name,
  category,
  price,
  image: `/images/products/${image}.jpg`,
  material,
  dimensions,
  finish,
  rooms,
  description,
  featured: flags?.includes("featured"),
  isNew: flags?.includes("new"),
}));

export const ROOMS: Room[] = ["Living", "Bedroom", "Dining", "Entryway", "Study"];

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const productsIn = (slug: CategorySlug) => PRODUCTS.filter((p) => p.category === slug);
export const coverImage = (c: Category) => `/images/products/${c.cover}.jpg`;
export const FEATURED = PRODUCTS.filter((p) => p.featured);

/** Same category first, then shared rooms, never the product itself. */
export function related(p: Product, n = 4) {
  const same = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category);
  const room = PRODUCTS.filter((x) => x.slug !== p.slug && x.category !== p.category && x.rooms.some((r) => p.rooms.includes(r)));
  return [...same, ...room].slice(0, n);
}
