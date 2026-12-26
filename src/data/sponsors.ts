export interface SponsorshipTier {
  id: "title" | "diamond" | "platinum" | "gold" | "silver" | "bronze";
  name: string;
  amount: string;
  numericLakhs: number;
  tagline: string;
  badgeColor: string;
  highlighted?: boolean;
}

export interface BenefitRow {
  id: string;
  benefit: string;
  tiers: Record<SponsorshipTier["id"], boolean>;
}

export interface PreviousSponsor {
  id: string;
  name: string;
  sector: string;
  monogram: string;
  accent: string;
}

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: "title",
    name: "Title Sponsor",
    amount: "25 Lakhs",
    numericLakhs: 25,
    tagline: "Festival Presenting Partner — Co-branded across every reel & stage",
    badgeColor: "#E5B44B",
    highlighted: true,
  },
  {
    id: "diamond",
    name: "Diamond Sponsor",
    amount: "20 Lakhs",
    numericLakhs: 20,
    tagline: "Main Stage & Gate Branding + Promotional Events",
    badgeColor: "#D9E4EC",
  },
  {
    id: "platinum",
    name: "Platinum Sponsor",
    amount: "15 Lakhs",
    numericLakhs: 15,
    tagline: "After-Movie Feature + Participant Database Access",
    badgeColor: "#B8C4CC",
  },
  {
    id: "gold",
    name: "Gold Sponsor",
    amount: "10 Lakhs",
    numericLakhs: 10,
    tagline: "On-Campus Branding, Stage Backdrops & Goodies",
    badgeColor: "#D4A037",
  },
  {
    id: "silver",
    name: "Silver Sponsor",
    amount: "5 Lakhs",
    numericLakhs: 5,
    tagline: "Website Link & Social Media Promotion",
    badgeColor: "#A8A9AD",
  },
  {
    id: "bronze",
    name: "Bronze Sponsor",
    amount: "3 Lakhs",
    numericLakhs: 3,
    tagline: "Essential Campus & Digital Visibility",
    badgeColor: "#B87333",
  },
];

export const BENEFIT_MATRIX: BenefitRow[] = [
  {
    id: "website-link",
    benefit: "Link to your website on our fest's website",
    tiers: { title: true, diamond: true, platinum: true, gold: true, silver: true, bronze: true },
  },
  {
    id: "social-logo",
    benefit: "Logo on fest's social media handles",
    tiers: { title: true, diamond: true, platinum: true, gold: true, silver: true, bronze: true },
  },
  {
    id: "online-media-partners",
    benefit: "Branding through online media partners",
    tiers: { title: true, diamond: true, platinum: true, gold: true, silver: false, bronze: false },
  },
  {
    id: "formal-event-sponsors",
    benefit: "Formal event sponsors",
    tiers: { title: true, diamond: true, platinum: true, gold: true, silver: false, bronze: false },
  },
  {
    id: "goodies",
    benefit: "Items through goodies",
    tiers: { title: true, diamond: true, platinum: true, gold: true, silver: false, bronze: false },
  },
  {
    id: "on-campus-branding",
    benefit: "On-campus branding",
    tiers: { title: true, diamond: true, platinum: true, gold: true, silver: false, bronze: false },
  },
  {
    id: "stage-backdrop",
    benefit: "Backdrop on stages",
    tiers: { title: true, diamond: true, platinum: true, gold: true, silver: false, bronze: false },
  },
  {
    id: "online-meetings",
    benefit: "Online meetings",
    tiers: { title: true, diamond: true, platinum: true, gold: false, silver: false, bronze: false },
  },
  {
    id: "participant-db",
    benefit: "Access to participant's database",
    tiers: { title: true, diamond: true, platinum: true, gold: false, silver: false, bronze: false },
  },
  {
    id: "after-movie",
    benefit: "Feature in after movie",
    tiers: { title: true, diamond: true, platinum: true, gold: false, silver: false, bronze: false },
  },
  {
    id: "standees",
    benefit: "Standees",
    tiers: { title: true, diamond: true, platinum: false, gold: false, silver: false, bronze: false },
  },
  {
    id: "main-stage-gate",
    benefit: "Main stage / gate branding",
    tiers: { title: true, diamond: true, platinum: false, gold: false, silver: false, bronze: false },
  },
  {
    id: "promotional-events",
    benefit: "Promotional events",
    tiers: { title: true, diamond: true, platinum: false, gold: false, silver: false, bronze: false },
  },
  {
    id: "ceo-honored",
    benefit: "Head / CEO to be honored at stage",
    tiers: { title: true, diamond: false, platinum: false, gold: false, silver: false, bronze: false },
  },
  {
    id: "cert-merch-logos",
    benefit: "Logos on certificates / invitation & merch",
    tiers: { title: true, diamond: false, platinum: false, gold: false, silver: false, bronze: false },
  },
  {
    id: "one-on-one",
    benefit: "1-on-1 meetings",
    tiers: { title: true, diamond: false, platinum: false, gold: false, silver: false, bronze: false },
  },
  {
    id: "multi-platform",
    benefit: "Multi-platform exposure",
    tiers: { title: true, diamond: false, platinum: false, gold: false, silver: false, bronze: false },
  },
];

export const ADDITIONAL_PARTNERS = [
  { name: "Food and Beverage Partner", fee: "1 Lakh", note: "Stalls, vouchers & refreshment zones" },
  { name: "Banking Partner", fee: "1 Lakh", note: "Campus financial literacy & desk branding" },
  { name: "Travel Partner", fee: "1 Lakh", note: "Inter-city transit & delegate shuttle co-branding" },
  { name: "Delivery Partner", fee: "1 Lakh", note: "On-ground parcel & food drop activations" },
  { name: "Educational Partner", fee: "1 Lakh", note: "Workshops, prep kits & student outreach" },
  { name: "Credential Partner", fee: "1 Lakh", note: "Verified digital badges & certificates" },
  { name: "Crypto Partner", fee: "1 Lakh", note: "Web3 tracks & developer bounties" },
  { name: "Media & Digital Partner", fee: "1 Lakh", note: "Coverage, reels & campus spotlight" },
  { name: "Event Partner", fee: "1 Lakh", note: "Dedicated event naming & stage mention" },
  { name: "Gift Partner", fee: "1 Lakh", note: "Winner hampers & speaker mementos" },
  { name: "E-Commerce Partner", fee: "1 Lakh", note: "Merch & coupon integrations" },
  { name: "Style & Clothing Partner", fee: "1 Lakh", note: "Cultural runway & fest apparel" },
];

export const PREVIOUS_SPONSORS: PreviousSponsor[] = [
  { id: "canara", name: "Canara Bank", sector: "Banking", monogram: "CB", accent: "#0078C1" },
  { id: "cub", name: "City Union Bank", sector: "Banking", monogram: "CUB", accent: "#3B1E6D" },
  { id: "indian-bank", name: "Indian Bank", sector: "Banking", monogram: "IB", accent: "#0E3C75" },
  { id: "sbi", name: "State Bank of India", sector: "Banking", monogram: "SBI", accent: "#1A66B8" },
  { id: "icici", name: "ICICI Bank", sector: "Banking", monogram: "IC", accent: "#B02A1E" },
  { id: "foxconn", name: "Foxconn", sector: "Technology", monogram: "FX", accent: "#0B4A91" },
  { id: "danieli", name: "Danieli", sector: "Engineering", monogram: "DN", accent: "#003B73" },
  { id: "servo", name: "IndianOil Servo", sector: "Energy", monogram: "SV", accent: "#D12627" },
  { id: "sonata", name: "Sonata Software", sector: "IT & Software", monogram: "SN", accent: "#A31C24" },
  { id: "unstop", name: "Unstop", sector: "Platform Partner", monogram: "UN", accent: "#1C4980" },
  { id: "wonderla", name: "Wonderla", sector: "Entertainment", monogram: "WL", accent: "#D97706" },
  { id: "abhibus", name: "AbhiBus", sector: "Travel", monogram: "AB", accent: "#C81E1E" },
  { id: "kauvery", name: "Kauvery Hospital", sector: "Healthcare", monogram: "KH", accent: "#C0267D" },
  { id: "tnpl", name: "TNPL", sector: "Manufacturing", monogram: "TN", accent: "#166534" },
  { id: "stratinfinity", name: "Stratinfinity", sector: "Consulting", monogram: "ST", accent: "#0284C7" },
  { id: "station-s", name: "Station - S", sector: "Startup Studio", monogram: "SS", accent: "#27272A" },
  { id: "truscholar", name: "TruScholar", sector: "Credentials", monogram: "TS", accent: "#DC2626" },
  { id: "techsoft", name: "Techsoft Zets", sector: "Data & Tech", monogram: "TZ", accent: "#2563EB" },
  { id: "bigstay", name: "Bigstay", sector: "Hospitality", monogram: "BS", accent: "#1F2937" },
  { id: "nighthawk", name: "Night Hawk", sector: "Lifestyle", monogram: "NH", accent: "#18181B" },
  { id: "abhinandana", name: "Abhinandana Media", sector: "Media Services", monogram: "AM", accent: "#7B1113" },
  { id: "sowmiya", name: "Hotel Sowmiya Inn", sector: "Hospitality", monogram: "HS", accent: "#991B1B" },
  { id: "netcon", name: "Netcon", sector: "Cloud & Infra", monogram: "NC", accent: "#65A30D" },
  { id: "yumside", name: "Tata Sampann Yumside", sector: "Food & Beverage", monogram: "YS", accent: "#15803D" },
  { id: "foodie-box", name: "The Foodie Box", sector: "Food Partner", monogram: "FB", accent: "#B45309" },
  { id: "tabhi", name: "Tabhi", sector: "Enterprise", monogram: "TB", accent: "#EA580C" },
  { id: "rocket-mandi", name: "Arabian Rocket Mandi", sector: "Dining", monogram: "RM", accent: "#92400E" },
  { id: "sri-sai", name: "Sri Sai Constructions", sector: "Infrastructure", monogram: "SC", accent: "#57534E" },
];
