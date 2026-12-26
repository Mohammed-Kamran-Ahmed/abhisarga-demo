export interface MerchItem {
  id: string;
  name: string;
  editionTag: string;
  price: number;
  category: "Apparel" | "Accessories" | "Collectibles";
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  image: string;
  badge?: string;
}

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: "first-show-tee",
    name: "First Day First Show Oversized Tee",
    editionTag: "240 GSM Combed Cotton • Screen Printed",
    price: 549,
    category: "Apparel",
    description:
      "Heavyweight vintage parchment & deep maroon oversized tee featuring hand-painted Abhisarga '27 marquee typography and 35mm filmstrip back print.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Theatre Maroon", hex: "#7B1113" },
      { name: "Parchment Cream", hex: "#EAD5AD" },
      { name: "Projector Ink", hex: "#1E1410" },
    ],
    image: "/images/merch/retro-tee.svg",
    badge: "Bestseller",
  },
  {
    id: "talkies-hoodie",
    name: "90s Talkies Varsity Hoodie",
    editionTag: "360 GSM French Terry • Puff Print",
    price: 1099,
    category: "Apparel",
    description:
      "Warm fleece hoodie celebrating late-night hackathons and midnight pro-shows, with gold embroidered clapperboard crest on the chest.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Velvet Crimson", hex: "#5C0A0C" },
      { name: "Charcoal Reel", hex: "#231410" },
    ],
    image: "/images/merch/talkies-hoodie.svg",
    badge: "Limited Drop",
  },
  {
    id: "celluloid-tote",
    name: "35mm Celluloid Canvas Tote",
    editionTag: "12 oz Heavy Canvas • Gusseted",
    price: 349,
    category: "Accessories",
    description:
      "Built for hackathon laptops and festival passes, styled like an archival film canister sleeve with antique gold print.",
    sizes: ["One Size"],
    colors: [
      { name: "Natural Canvas", hex: "#F4E6C8" },
      { name: "Sepia Black", hex: "#2C1B15" },
    ],
    image: "/images/merch/celluloid-tote.svg",
  },
  {
    id: "cassette-pins",
    name: "90s Mixtape & Clapper Enamel Pins",
    editionTag: "Hard Enamel • Brass Plated Set of 3",
    price: 249,
    category: "Collectibles",
    description:
      "Collectible brass-finish pins: a golden film reel, retro audio cassette, and the Abhisarga '27 ticket stub.",
    sizes: ["Set of 3"],
    colors: [{ name: "Antique Brass", hex: "#D4A037" }],
    image: "/images/merch/enamel-pins.svg",
    badge: "Collector's Pick",
  },
  {
    id: "directors-cap",
    name: "Director's Cut Corduroy Cap",
    editionTag: "Vintage Corduroy • Brass Buckle",
    price: 399,
    category: "Accessories",
    description:
      "Structured 6-panel retro corduroy cap with 'ABHISARGA 27' marquee stitching.",
    sizes: ["Adjustable"],
    colors: [
      { name: "Burgundy Cord", hex: "#7B1113" },
      { name: "Camel Gold", hex: "#C9A15E" },
    ],
    image: "/images/merch/directors-cap.svg",
  },
  {
    id: "interval-mug",
    name: "Interval Cutting Chai Ceramic Mug",
    editionTag: "350 ml Matte Stoneware",
    price: 299,
    category: "Collectibles",
    description:
      "Fuel your 60-hour Agentica sprints with our retro theatre 'INTERVAL' ticket-printed stoneware mug.",
    sizes: ["350ml"],
    colors: [{ name: "Cream & Maroon", hex: "#F4E6C8" }],
    image: "/images/merch/interval-mug.svg",
  },
];
