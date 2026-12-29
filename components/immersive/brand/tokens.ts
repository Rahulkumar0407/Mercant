// Shared visual tokens for /preview/mercant-immersive.
// The palette comes from the approved art direction: warm paper, deep ink,
// butter, lavender, mint, coral, cobalt and approval green. Only tints/shades
// derived from those eight hues are added for surfaces and rules.

export const C = {
  // Core mockup tokens
  paper: "#FAF6EE",
  paperDeep: "#F1EADB",
  paperLight: "#FFFCF5",
  ink: "#15151D",
  inkSoft: "#3E3C4B",
  inkMuted: "#6E6A7C",
  butter: "#F8D66D",
  butterSoft: "#FCEAB4",
  butterDeep: "#D9A91F",
  lavender: "#DDD3FA",
  lavenderSoft: "#EEE8FD",
  lavenderDeep: "#5A43B8",
  mint: "#C7E8D3",
  mintSoft: "#E7F5EC",
  mintDeep: "#157A56",
  coral: "#EF6548",
  coralSoft: "#FCE2DA",
  coralDeep: "#B93B24",
  cobalt: "#3559E0",
  cobaltSoft: "#DDE5FC",
  cobaltDeep: "#233EA8",
  green: "#16834B",
  greenSoft: "#D8EFE1",
  white: "#FFFFFF",
  // Warm skin tones for the two recurring characters and their neighbours
  skinWarm: "#E8A87C",
  skinBrown: "#9A5B3D",
  skinPeach: "#F4C3A2",
  hair: "#1E1A22",
  // Rules
  rule: "rgba(21, 21, 29, 0.14)",
  ruleStrong: "rgba(21, 21, 29, 0.3)",
  shadow: "rgba(21, 21, 29, 0.12)",
} as const;

export type StoryProduct = {
  id: "lamp" | "stand";
  name: string;
  shortName: string;
  category: "Accessories";
  pricePaise: number;
  costPaise: number;
  marginPct: number;
  stock: number;
  blurb: string;
};

// The illustrated desk scenario used in Chapters 3, 4, 5 and 6. These products
// are illustrative, but every verdict in those chapters is produced by the
// real Policy Gate (lib/policy/gate.ts) against this catalog.
export const STORY_PRODUCTS: Record<StoryProduct["id"], StoryProduct> = {
  lamp: {
    id: "lamp",
    name: "Warm Reading Lamp",
    shortName: "Desk lamp",
    category: "Accessories",
    pricePaise: 249900,
    costPaise: 179900,
    marginPct: 28,
    stock: 24,
    blurb: "A pool of warm light for late pages.",
  },
  stand: {
    id: "stand",
    name: "Oak Laptop Stand",
    shortName: "Laptop stand",
    category: "Accessories",
    pricePaise: 199900,
    costPaise: 99900,
    marginPct: 50,
    stock: 18,
    blurb: "Lifts the screen to meet the lamp.",
  },
};

// Also keep the real demo catalog SKUs available for documentation and any
// future bridge to live store data. The story chapters use STORY_PRODUCTS above
// so the desk narrative stays visually coherent; real products appear in the
// trust copy only as the same store catalog the Policy Gate protects.
export const CATALOG_FLOOR_PCT = 20; // Accessories floor in lib/policy/gate.ts

export const rupee = (paise: number) =>
  "₹" + Math.round(paise / 100).toLocaleString("en-IN");

export const rupeePaise = (paise: number) =>
  "₹" + (paise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
