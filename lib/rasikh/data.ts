export interface StoneSpecimen {
  id: string;
  name: string;
  category: string;
  origin: string;
  tagline: string;
  finishes: string[];
  formats: string[];
  density: string;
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
    id: "jet-black",
    name: "Jet Black Granite",
    category: "Rough Block · Slab",
    origin: "Karnataka, India",
    tagline: "Tight black grain built for clean slabs and dressed export blocks.",
    finishes: ["Mirror Polished", "Honed", "Flamed"],
    formats: ["Dimensional Blocks", "20mm / 30mm Slabs", "Cut-to-Size"],
    density: "2.95 g/cm³",
    image: "/rasikh/stone-jet-black.webp",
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
    formats: ["Dimensional Blocks", "Gangsaw Slabs", "Monuments"],
    density: "2.72 g/cm³",
    image: "/rasikh/stone-kuppam-green.webp",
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
    density: "3.02 g/cm³",
    image: "/rasikh/stone-black-galaxy.webp",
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
  {
    id: "blocks",
    label: "Rough Blocks",
    detail: "Dimensional quarry blocks",
    icon: "cubes",
  },
  {
    id: "slabs",
    label: "Granite Slabs",
    detail: "Gangsaw & cutter sizes",
    icon: "layers",
  },
  {
    id: "sourcing",
    label: "Direct Sourcing",
    detail: "South Indian quarry belt",
    icon: "compass",
  },
  {
    id: "grading",
    label: "Block Grading",
    detail: "Checked before dispatch",
    icon: "shield",
  },
  {
    id: "custom",
    label: "Cut-to-Size",
    detail: "Spec-driven stone orders",
    icon: "ruler",
  },
  {
    id: "export",
    label: "Global Export",
    detail: "Container & port ready",
    icon: "ship",
  },
];

export const MONOLITH_COMMITMENTS = [
  {
    code: "01",
    title: "Wet & dry lot proof",
    body: "High-res face photos and real block dimensions sent before you confirm.",
  },
  {
    code: "02",
    title: "Square-dressed yield",
    body: "Blocks trimmed clean at the quarry bench for honest cubic-metre recovery.",
  },
  {
    code: "03",
    title: "Clear export handling",
    body: "Fumigated lashing, container load photos, and direct port coordination.",
  },
] as const;

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Quarry Selection",
    short: "Lot checks across South Indian granite belts.",
    detail:
      "We check vein flow, hairline cracks, and colour match at the bench before setting a single block aside for your order.",
    code: "HS 2516.11",
  },
  {
    step: "02",
    title: "Dressing & Grading",
    short: "Square faces ready for clean gangsaw cuts.",
    detail:
      "Rough blocks are dressed straight, measured in cubic metres, photographed wet and dry, and logged for your sign-off.",
    code: "M³ LOGGED",
  },
  {
    step: "03",
    title: "Processing & Finish",
    short: "Polished, honed, flamed, or leathered.",
    detail:
      "Raw rough blocks or finished slabs and cut-to-size stone, every finish matches the exact thickness and surface brief you send.",
    code: "20 / 30 MM",
  },
  {
    step: "04",
    title: "Packing & Dispatch",
    short: "Weight-balanced lashing and port loading.",
    detail:
      "We line up yard-to-port haulage, seaworthy timber packing, and full loading photos before the vessel clears port.",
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

  const message = lines.join("\n");
  return `https://wa.me/${RASIKH_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
