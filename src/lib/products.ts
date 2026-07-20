export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  material: string;
  color: string;
  accent: string;
  image: string;
  sale?: boolean;
  description: string;
};

export const products: Product[] = [
  // ---------- Ceramics ----------
  {
    slug: "kiln-stoneware-jug",
    name: "Kiln Stoneware Jug",
    category: "Ceramics",
    price: 58,
    material: "Reclaimed stoneware",
    color: "#c7b9a3",
    accent: "#8a6f4c",
    image: "/products/kiln-stoneware-jug.avif",
    description:
      "Hand-thrown in small batches, each jug carries the faint ridges of the wheel. Food-safe glaze, oven and dishwasher friendly.",
  },
  {
    slug: "glass-carafe",
    name: "Hand-Blown Carafe",
    category: "Ceramics",
    price: 42,
    material: "Borosilicate glass",
    color: "#cfd8cf",
    accent: "#2f4f3d",
    image: "/products/glass-carafe.jpg",
    description:
      "Blown by a single glassmaker in one continuous piece — no seams, no handles to catch a towel.",
  },
  {
    slug: "ceramic-mug",
    name: "Speckled Ceramic Mug",
    category: "Ceramics",
    price: 22,
    material: "Speckled stoneware",
    color: "#d6cdbf",
    accent: "#6b5f4f",
    image: "/products/ceramic-mug.jpg",
    description:
      "A weighty little mug with a satisfying speckle finish. Holds a full 300ml of your morning coffee.",
  },
  {
    slug: "ceramic-bowls",
    name: "Nesting Ceramic Bowls",
    category: "Ceramics",
    price: 46,
    material: "Glazed stoneware, set of 3",
    color: "#e6e1d8",
    accent: "#5a6b5f",
    image: "/products/ceramic-bowls.jpg",
    sale: true,
    description:
      "Three sizes that stack neatly into one another — for soup, for salad, for whatever the day calls for.",
  },
  {
    slug: "ceramic-vase",
    name: "Matte Ceramic Vase",
    category: "Ceramics",
    price: 38,
    material: "Matte-glazed stoneware",
    color: "#cbd0c6",
    accent: "#3f4a3d",
    image: "/products/ceramic-vase.jpg",
    description:
      "A quiet, sculptural form built to hold a single stem or a full seasonal bunch.",
  },

  // ---------- Textiles ----------
  {
    slug: "wool-lambswool-throw",
    name: "Lambswool Throw",
    category: "Textiles",
    price: 96,
    material: "100% British lambswool",
    color: "#d9cdb8",
    accent: "#2f4f3d",
    image: "/products/wool-lambswool-throw.jpg",
    description:
      "Woven on century-old looms in the Scottish Borders. Gets softer with every wash.",
  },
  {
    slug: "unbleached-tote",
    name: "Unbleached Canvas Tote",
    category: "Textiles",
    price: 28,
    material: "14oz cotton canvas",
    color: "#e4dcc8",
    accent: "#8b8378",
    image: "/products/unbleached-tote.jpg",
    sale: true,
    description:
      "Heavy enough to carry a week of groceries, plain enough to carry anything else.",
  },
  {
    slug: "linen-napkins",
    name: "Linen Napkins, Set of 4",
    category: "Textiles",
    price: 34,
    material: "Stonewashed European linen",
    color: "#e8e1d3",
    accent: "#a3937a",
    image: "/products/linen-napkins.jpg",
    description:
      "Stonewashed for a lived-in softness from the first use. Machine washable, gets better with age.",
  },
  {
    slug: "wool-cushion",
    name: "Wool Cushion Cover",
    category: "Textiles",
    price: 44,
    material: "Felted wool blend",
    color: "#a9ab8e",
    accent: "#4a4d38",
    image: "/products/wool-cushion.jpg",
    description:
      "A dense, felted weave that holds its shape on the sofa season after season.",
  },
  {
    slug: "cotton-rug",
    name: "Woven Cotton Rug",
    category: "Textiles",
    price: 72,
    material: "Handwoven cotton",
    color: "#cfc3ab",
    accent: "#7c6a4c",
    image: "/products/cotton-rug.jpg",
    description:
      "Flat-woven by hand, light enough to shake out on the porch and reset by the door.",
  },

  // ---------- Kitchen ----------
  {
    slug: "cast-iron-trivet",
    name: "Cast Iron Trivet",
    category: "Kitchen",
    price: 32,
    material: "Raw cast iron",
    color: "#4b4640",
    accent: "#c1613c",
    image: "/products/cast-iron-trivet.jpg",
    description:
      "A single casting, seasoned by hand. Doubles as a small plant stand once the pans are put away.",
  },
  {
    slug: "olive-wood-board",
    name: "Olive Wood Board",
    category: "Kitchen",
    price: 64,
    material: "Tunisian olive wood",
    color: "#a98a54",
    accent: "#5c4326",
    image: "/products/olive-wood-board.jpg",
    description:
      "No two boards share a grain. Each is oiled once before it leaves the workshop, ready for years of bread and cheese.",
  },
  {
    slug: "wooden-spoons",
    name: "Wooden Spoon Set",
    category: "Kitchen",
    price: 26,
    material: "Beechwood, set of 3",
    color: "#c19a63",
    accent: "#5c4326",
    image: "/products/wooden-spoons.jpg",
    description:
      "Three everyday shapes carved from a single beech log — for stirring, serving, and scraping the pan.",
  },
  {
    slug: "enamel-dish",
    name: "Enamel Baking Dish",
    category: "Kitchen",
    price: 48,
    material: "Vitreous enamel over steel",
    color: "#e8e6df",
    accent: "#2f4f3d",
    image: "/products/enamel-dish.jpg",
    description:
      "Goes from oven to table without a second thought. The chip-resistant enamel only gets more charming with use.",
  },
  {
    slug: "tea-towel",
    name: "Linen Tea Towel",
    category: "Kitchen",
    price: 16,
    material: "Washed linen",
    color: "#d8d2c2",
    accent: "#8b8378",
    image: "/products/tea-towel.jpg",
    description:
      "Absorbent enough for the dishes, handsome enough to leave hanging on the oven door.",
  },

  // ---------- Paper Goods ----------
  {
    slug: "linen-bound-notebook",
    name: "Linen-Bound Notebook",
    category: "Paper Goods",
    price: 24,
    material: "Belgian linen, cotton paper",
    color: "#8f9c86",
    accent: "#4d5a45",
    image: "/products/linen-bound-notebook.jpg",
    description:
      "192 pages of 100gsm cotton paper wrapped in undyed linen. Lies flat from the first page to the last.",
  },
  {
    slug: "kraft-notecards",
    name: "Kraft Notecards, Set of 10",
    category: "Paper Goods",
    price: 18,
    material: "Recycled kraft card",
    color: "#c8ad86",
    accent: "#5c4326",
    image: "/products/kraft-notecards.jpg",
    description:
      "Ten blank cards and envelopes, cut from recycled kraft stock — for the notes worth writing by hand.",
  },
  {
    slug: "pencil-set",
    name: "Graphite Pencil Set",
    category: "Paper Goods",
    price: 14,
    material: "Cedar-cased graphite, set of 6",
    color: "#d9d2c2",
    accent: "#1f2420",
    image: "/products/pencil-set.jpg",
    description:
      "Six unlacquered cedar pencils, left plain so the wood grain does the talking.",
  },
  {
    slug: "wax-seal",
    name: "Wax Seal Stamp",
    category: "Paper Goods",
    price: 22,
    material: "Brass stamp, beechwood handle",
    color: "#c1613c",
    accent: "#1f2420",
    image: "/products/wax-seal.jpg",
    description:
      "A small brass die on a turned beechwood handle, for closing envelopes the slow way.",
  },
  {
    slug: "desk-calendar",
    name: "Minimal Desk Calendar",
    category: "Paper Goods",
    price: 20,
    material: "Uncoated card, oak stand",
    color: "#e4dcc8",
    accent: "#2f4f3d",
    image: "/products/desk-calendar.jpg",
    description:
      "No holidays, no branding — just the date, flipped by hand each morning.",
  },

  // ---------- Studio ----------
  {
    slug: "brass-desk-clip",
    name: "Brass Desk Clip",
    category: "Studio",
    price: 18,
    material: "Solid brass",
    color: "#b9905a",
    accent: "#1f2420",
    image: "/products/brass-desk-clip.jpg",
    description:
      "A small weight for a small stack of paper. Ages into a warm patina with handling.",
  },
  {
    slug: "pen-holder",
    name: "Ceramic Pen Holder",
    category: "Studio",
    price: 24,
    material: "Glazed stoneware",
    color: "#cfc9bd",
    accent: "#4d5a45",
    image: "/products/pen-holder.jpg",
    description:
      "A simple cylinder with enough weight to stay put on a busy desk.",
  },
  {
    slug: "wooden-ruler",
    name: "Wooden Desk Ruler",
    category: "Studio",
    price: 12,
    material: "Beechwood, brass edge",
    color: "#c19a63",
    accent: "#1f2420",
    image: "/products/wooden-ruler.jpg",
    description:
      "A 30cm beechwood ruler with a brass edge that keeps a knife blade from chewing up the wood.",
  },
  {
    slug: "cable-organizer",
    name: "Leather Cable Organizer",
    category: "Studio",
    price: 16,
    material: "Vegetable-tanned leather",
    color: "#8a6f4c",
    accent: "#1f2420",
    image: "/products/cable-organizer.jpg",
    sale: true,
    description:
      "A simple leather wrap that keeps one cable coiled and untangled in a drawer.",
  },
  {
    slug: "paperweight",
    name: "Glass Paperweight",
    category: "Studio",
    price: 20,
    material: "Cast glass",
    color: "#cfd8cf",
    accent: "#2f4f3d",
    image: "/products/paperweight.jpg",
    description:
      "A dense little dome of cast glass, heavy enough to hold down a stack of receipts.",
  },

  // ---------- Lighting ----------
  {
    slug: "ceramic-lamp",
    name: "Ceramic Table Lamp",
    category: "Lighting",
    price: 88,
    material: "Glazed ceramic, linen shade",
    color: "#cfc9bd",
    accent: "#4d5a45",
    image: "/products/ceramic-lamp.jpg",
    description:
      "A rounded ceramic base under a hand-stitched linen shade — soft light for a quiet corner.",
  },
  {
    slug: "pillar-candles",
    name: "Pillar Candle Set",
    category: "Lighting",
    price: 30,
    material: "Unscented soy wax, set of 3",
    color: "#e8e1d3",
    accent: "#c1613c",
    image: "/products/pillar-candles.jpg",
    description:
      "Three graduated pillars, hand-poured and left unscented so they burn clean on any table.",
  },
  {
    slug: "rattan-pendant",
    name: "Rattan Pendant Light",
    category: "Lighting",
    price: 76,
    material: "Woven natural rattan",
    color: "#c19a63",
    accent: "#5c4326",
    image: "/products/rattan-pendant.jpg",
    sale: true,
    description:
      "Hand-woven rattan casts a warm, dappled glow — a quick way to soften any ceiling.",
  },
  {
    slug: "brass-candleholder",
    name: "Brass Candle Holder",
    category: "Lighting",
    price: 34,
    material: "Solid brass",
    color: "#b9905a",
    accent: "#1f2420",
    image: "/products/brass-candleholder.jpg",
    description:
      "A slender brass stem that holds a single taper steady at the table.",
  },
  {
    slug: "paper-lantern",
    name: "Paper Lantern Light",
    category: "Lighting",
    price: 40,
    material: "Rice paper, bamboo frame",
    color: "#e4dcc8",
    accent: "#8b8378",
    image: "/products/paper-lantern.jpg",
    description:
      "A featherweight bamboo-framed lantern that diffuses light into a soft, even glow.",
  },

  // ---------- Bath & Body ----------
  {
    slug: "soap-bar",
    name: "Handmade Soap Bar",
    category: "Bath & Body",
    price: 12,
    material: "Cold-processed, olive oil base",
    color: "#e6e1d8",
    accent: "#8a6f4c",
    image: "/products/soap-bar.jpg",
    description:
      "Cured for six weeks before it ever reaches a shelf — a dense, long-lasting bar.",
  },
  {
    slug: "bath-towel",
    name: "Linen Bath Towel",
    category: "Bath & Body",
    price: 38,
    material: "Waffle-weave linen",
    color: "#a9ab8e",
    accent: "#4a4d38",
    image: "/products/bath-towel.jpg",
    description:
      "A waffle-weave linen towel that dries fast and softens with every wash.",
  },
  {
    slug: "bath-brush",
    name: "Wooden Bath Brush",
    category: "Bath & Body",
    price: 22,
    material: "Beechwood, natural bristle",
    color: "#c19a63",
    accent: "#5c4326",
    image: "/products/bath-brush.jpg",
    description:
      "A long beechwood handle and natural bristle head, built for a proper morning routine.",
  },
  {
    slug: "soap-dish",
    name: "Ceramic Soap Dish",
    category: "Bath & Body",
    price: 16,
    material: "Glazed stoneware",
    color: "#cfc9bd",
    accent: "#3f4a3d",
    image: "/products/soap-dish.jpg",
    description:
      "A gently ridged dish that keeps a bar of soap dry and out of standing water.",
  },
  {
    slug: "body-brush",
    name: "Natural Bristle Body Brush",
    category: "Bath & Body",
    price: 24,
    material: "Cactus bristle, beechwood",
    color: "#8a6f4c",
    accent: "#1f2420",
    image: "/products/body-brush.jpg",
    description:
      "Firm cactus bristles set into a beechwood back, for dry brushing before the shower.",
  },

  // ---------- Bedding ----------
  {
    slug: "linen-sheets",
    name: "Linen Bed Sheet Set",
    category: "Bedding",
    price: 128,
    material: "Stonewashed European linen",
    color: "#d9d2c2",
    accent: "#8b8378",
    image: "/products/linen-sheets.jpg",
    description:
      "A full set — fitted sheet, flat sheet, two pillowcases — in stonewashed linen that softens with every wash.",
  },
  {
    slug: "pillowcase",
    name: "Cotton Pillowcase, Pair",
    category: "Bedding",
    price: 32,
    material: "Combed cotton percale",
    color: "#e8e1d3",
    accent: "#4a4d38",
    image: "/products/pillowcase.jpg",
    description:
      "Crisp percale cotton, woven dense enough to stay cool through the night.",
  },
  {
    slug: "waffle-blanket",
    name: "Waffle Weave Blanket",
    category: "Bedding",
    price: 68,
    material: "Cotton waffle weave",
    color: "#cfc3ab",
    accent: "#7c6a4c",
    image: "/products/waffle-blanket.jpg",
    sale: true,
    description:
      "A breathable waffle weave that's light enough for summer, warm enough for the rest of the year.",
  },
  {
    slug: "duvet-cover",
    name: "Linen Duvet Cover",
    category: "Bedding",
    price: 112,
    material: "Washed French linen",
    color: "#cbd0c6",
    accent: "#3f4a3d",
    image: "/products/duvet-cover.jpg",
    description:
      "Washed until soft before it ever ships, with corner ties to keep the insert in place.",
  },
  {
    slug: "knit-pillow",
    name: "Chunky Knit Throw Pillow",
    category: "Bedding",
    price: 42,
    material: "Merino wool knit",
    color: "#a9ab8e",
    accent: "#2f4f3d",
    image: "/products/knit-pillow.jpg",
    description:
      "Hand-knit in a chunky rib stitch, with a removable cover for easy washing.",
  },

  // ---------- Outdoor & Garden ----------
  {
    slug: "terracotta-pot",
    name: "Terracotta Plant Pot",
    category: "Outdoor & Garden",
    price: 26,
    material: "Unglazed terracotta",
    color: "#c1613c",
    accent: "#5c4326",
    image: "/products/terracotta-pot.jpg",
    description:
      "Porous, unglazed terracotta that lets roots breathe — ages into a soft patina outdoors.",
  },
  {
    slug: "garden-tools",
    name: "Hand Garden Tool Set",
    category: "Outdoor & Garden",
    price: 44,
    material: "Forged steel, ash handles",
    color: "#a98a54",
    accent: "#1f2420",
    image: "/products/garden-tools.jpg",
    description:
      "A trowel, fork, and cultivator forged from a single piece of steel with turned ash handles.",
  },
  {
    slug: "watering-can",
    name: "Galvanized Watering Can",
    category: "Outdoor & Garden",
    price: 36,
    material: "Galvanized steel",
    color: "#8b8378",
    accent: "#1f2420",
    image: "/products/watering-can.jpg",
    description:
      "A long-spouted galvanized can built to last through seasons of daily watering.",
  },
  {
    slug: "outdoor-basket",
    name: "Woven Outdoor Basket",
    category: "Outdoor & Garden",
    price: 48,
    material: "Water hyacinth weave",
    color: "#c19a63",
    accent: "#5c4326",
    image: "/products/outdoor-basket.jpg",
    description:
      "Tightly woven from water hyacinth, sturdy enough for firewood or a stack of cushions.",
  },
  {
    slug: "plant-stand",
    name: "Wooden Plant Stand",
    category: "Outdoor & Garden",
    price: 52,
    material: "Solid oak",
    color: "#a98a54",
    accent: "#5c4326",
    sale: true,
    image: "/products/plant-stand.jpg",
    description:
      "A three-legged oak stand, tall enough to catch the light by a window or a porch corner.",
  },

  // ---------- Home Fragrance ----------
  {
    slug: "soy-candle",
    name: "Soy Candle Jar",
    category: "Home Fragrance",
    price: 28,
    material: "Soy wax, glass jar",
    color: "#e8e1d3",
    accent: "#c1613c",
    image: "/products/soy-candle.jpg",
    description:
      "Poured into a reusable glass jar, with a burn time of roughly 45 hours.",
  },
  {
    slug: "reed-diffuser",
    name: "Reed Diffuser",
    category: "Home Fragrance",
    price: 32,
    material: "Glass bottle, rattan reeds",
    color: "#cfc9bd",
    accent: "#4d5a45",
    image: "/products/reed-diffuser.jpg",
    description:
      "A slow, steady scent release through natural rattan reeds — no flame required.",
  },
  {
    slug: "incense-holder",
    name: "Ceramic Incense Holder",
    category: "Home Fragrance",
    price: 18,
    material: "Glazed stoneware",
    color: "#d6cdbf",
    accent: "#3f4a3d",
    image: "/products/incense-holder.jpg",
    description:
      "A minimal dish shaped to catch ash, finished in the same glaze as the rest of the studio line.",
  },
  {
    slug: "oil-bottle",
    name: "Essential Oil Bottle",
    category: "Home Fragrance",
    price: 20,
    material: "Amber glass",
    color: "#a98a54",
    accent: "#1f2420",
    image: "/products/oil-bottle.jpg",
    description:
      "UV-protective amber glass keeps oils stable, with a glass dropper for precise use.",
  },
  {
    slug: "candle-tin",
    name: "Scented Candle Tin",
    category: "Home Fragrance",
    price: 16,
    material: "Soy wax, travel tin",
    color: "#c19a63",
    accent: "#5c4326",
    image: "/products/candle-tin.jpg",
    description:
      "A travel-friendly tin candle, small enough to pack but strong enough to fill a room.",
  },
];

export const categories = [
  "Ceramics",
  "Textiles",
  "Kitchen",
  "Paper Goods",
  "Studio",
  "Lighting",
  "Bath & Body",
  "Bedding",
  "Outdoor & Garden",
  "Home Fragrance",
];