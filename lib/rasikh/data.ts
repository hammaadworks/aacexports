export interface StoneSpecimen {
  id: string;
  name: string;
  altName?: string;
  category: string;
  origin: string;
  tagline: string;
  finishes: string[];
  formats: string[];
  image: string;
  accentHex: string;
  chipBg: string;
  chipInk: string;
}

export interface CapabilityBadge {
  id: string;
  label: string;
  detail: string;
  icon: "cubes" | "layers" | "compass" | "shield" | "ruler" | "ship";
}

export interface ProcessStage {
  step: string;
  title: string;
  short: string;
  detail: string;
  code: string;
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}

export const RASIKH_CONFIG = {
  brandName: "RASIKH",
  legalName: "RASIKH Global Resources LLP",
  legalNote: "Name reserved (MCA), incorporation in progress",
  city: "Bengaluru, India",
  // Single source of truth: swap this one value when RASIKH's dedicated WhatsApp number is live.
  whatsappNumber: "919986217867",
  whatsappDisplay: "+91 99862 17867",
  parentHref: "/",
  parentLabel: "Al Ahmad Continental",
} as const;

export const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "stones", label: "Stones" },
  { id: "about", label: "About" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
] as const;

export const STONE_SPECIMENS: StoneSpecimen[] = [
  {
    id: "madanapalli-white",
    name: "Madanapalli White",
    altName: "Viscont White · Silver Cloud",
    category: "High Demand",
    origin: "Andhra Pradesh, India",
    tagline: "Ivory base with sweeping charcoal and grey waves for slabs and countertops.",
    finishes: ["Polished", "Honed", "Leathered"],
    formats: ["Rough Blocks", "Gangsaw Slabs", "Cut-to-Size"],
    image: withBasePath("/rasikh/stone-madanapalli-white.webp"),
    accentHex: "#B9914A",
    chipBg: "#F3EFE5",
    chipInk: "#1E3021",
  },
  {
    id: "jet-black",
    name: "Jet Black Granite",
    category: "Rough Block · Slab",
    origin: "Karnataka, India",
    tagline: "Tight black grain built for clean slabs and dressed export blocks.",
    finishes: ["Mirror Polished", "Honed", "Flamed"],
    formats: ["Rough Blocks", "20mm / 30mm Slabs", "Cut-to-Size"],
    image: withBasePath("/rasikh/stone-jet-black.webp"),
    accentHex: "#B9914A",
    chipBg: "#F3EFE5",
    chipInk: "#141A16",
  },
  {
    id: "kuppam-green",
    name: "Kuppam Green",
    category: "Architectural Slab",
    origin: "South India",
    tagline: "Soft sage and green veining with dense, dependable cutting yield.",
    finishes: ["Polished", "Leathered", "Bush Hammered"],
    formats: ["Rough Blocks", "Gangsaw Slabs", "Monuments"],
    image: withBasePath("/rasikh/stone-kuppam-green.webp"),
    accentHex: "#4C6B46",
    chipBg: "#E4ECE0",
    chipInk: "#1E3021",
  },
  {
    id: "black-galaxy",
    name: "Black Galaxy",
    category: "Export Grade",
    origin: "Andhra Pradesh, India",
    tagline: "Deep black base dotted with fine bronze flecks that catch daylight.",
    finishes: ["High Gloss", "Honed", "Brushed"],
    formats: ["Rough Blocks", "Random Slabs", "Project Tiles"],
    image: withBasePath("/rasikh/stone-black-galaxy.webp"),
    accentHex: "#C59A57",
    chipBg: "#EFEAE0",
    chipInk: "#1A1713",
  },
];

export const ENQUIRY_FORMATS = [
  "Dimensional Rough Blocks",
  "Polished / Honed Slabs",
  "Tiles & Cut-to-Size",
  "Sourcing / Trade Agency",
] as const;

export const CAPABILITY_BADGES: CapabilityBadge[] = [
  { id: "blocks", label: "Rough Blocks", detail: "Quarry dressed", icon: "cubes" },
  { id: "slabs", label: "Granite Slabs", detail: "20 / 30 mm", icon: "layers" },
  { id: "sourcing", label: "Direct Source", detail: "South India", icon: "compass" },
  { id: "grading", label: "Lot Proof", detail: "Wet & dry", icon: "shield" },
  { id: "custom", label: "Cut-to-Size", detail: "Built to spec", icon: "ruler" },
  { id: "export", label: "Export Ready", detail: "FCL & LCL", icon: "ship" },
];

export const MONOLITH_COMMITMENTS = [
  {
    code: "01",
    title: "Wet & dry lot proof",
    body: "Wet photos sell blocks. Dry photos keep buyers. We send both with dimensions before you confirm.",
  },
  {
    code: "02",
    title: "Square-dressed yield",
    body: "Blocks trimmed clean at the bench for honest cubic-metre recovery on your gangsaw.",
  },
  {
    code: "03",
    title: "Container load photos",
    body: "Fumigated lashing and full load proof sent before the vessel clears port.",
  },
] as const;

export const MADANAPALLI_SPOTLIGHT = {
  name: "Madanapalli White",
  tradeNames: "Viscont White · Silver Cloud",
  origin: "Madanapalle Belt, Andhra Pradesh",
  headline: "Our highest-demand white granite.",
  body: "Chosen by slab yards and fabricators for bright ivory tone, crisp flowing movement, and consistent polish across large runs. Available in rough blocks, gangsaw slabs, and cut-to-size orders.",
  applications: [
    "Kitchen Countertops",
    "Flooring & Lobbies",
    "Exterior Cladding",
    "Stairs & Monuments",
  ],
  whatsappPreset: "Madanapalli White",
  whatsappNotes: "Requesting current Madanapalli White (Viscont White) block/slab availability and wet/dry photos.",
} as const;

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Quarry Selection",
    short: "Vein, crack, and colour checks at the bench.",
    detail: "We inspect each block face in person before reserving a single lot for your order.",
    code: "HS 2516.11",
  },
  {
    step: "02",
    title: "Dressing & Grading",
    short: "Square faces ready for clean gangsaw cuts.",
    detail: "Blocks are trimmed straight, measured in m³, and photographed wet and dry for sign-off.",
    code: "M³ LOGGED",
  },
  {
    step: "03",
    title: "Processing & Finish",
    short: "Polished, honed, flamed, or leathered.",
    detail: "Rough blocks, finished slabs, or cut-to-size — cut strictly to the thickness and finish you specify.",
    code: "20 / 30 MM",
  },
  {
    step: "04",
    title: "Packing & Dispatch",
    short: "Balanced lashing and port loading proof.",
    detail: "Seaworthy timber packing, yard-to-port haulage, and full container load photos before departure.",
    code: "FCL · LCL",
  },
];

export const ADDITIONAL_VARIETIES = [
  "Red Multicolour",
  "Paradiso",
  "Steel Grey",
  "Natural Stone Tiles",
  "Kerbstones & Cobbles",
] as const;

export function buildWhatsAppUrl(params: {
  stone?: string;
  format?: string;
  quantity?: string;
  port?: string;
  name?: string;
  notes?: string;
}): string {
  const lines = [
    "Assalamu alaikum / Hello RASIKH Global Resources,",
    "I would like to enquire about natural stone supply.",
  ];

  if (params.name?.trim()) lines.push(`Name / Company: ${params.name.trim()}`);
  if (params.stone?.trim()) lines.push(`Stone Variety: ${params.stone.trim()}`);
  if (params.format?.trim()) lines.push(`Format: ${params.format.trim()}`);
  if (params.quantity?.trim()) lines.push(`Est. Quantity: ${params.quantity.trim()}`);
  if (params.port?.trim()) lines.push(`Destination Port / City: ${params.port.trim()}`);
  if (params.notes?.trim()) lines.push(`Requirement Notes: ${params.notes.trim()}`);

  return `https://wa.me/${RASIKH_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
