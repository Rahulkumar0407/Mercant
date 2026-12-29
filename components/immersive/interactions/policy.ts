import type { GateVerdict, Mandate, Proposal } from "@/lib/policy/types";
import { evaluate } from "@/lib/policy/gate";
import type { GateContext } from "@/lib/policy/gate";
import { STORY_PRODUCTS } from "@/components/immersive/brand/tokens";

export const DESK_TOTAL_PAISE = STORY_PRODUCTS.lamp.pricePaise + STORY_PRODUCTS.stand.pricePaise;

export function deskBlendedMargin(includeStand: boolean): number {
  const lamp = STORY_PRODUCTS.lamp;
  const stand = STORY_PRODUCTS.stand;
  const revenue = includeStand ? lamp.pricePaise + stand.pricePaise : lamp.pricePaise;
  const cost = includeStand ? lamp.costPaise + stand.costPaise : lamp.costPaise;
  return Math.round(((revenue - cost) / revenue) * 100);
}

export function buildDeskProposal({ includeStand }: { includeStand: boolean }): Proposal {
  const lines = [STORY_PRODUCTS.lamp].concat(includeStand ? [STORY_PRODUCTS.stand] : []).map((product) => ({
    sku: product.id,
    short: product.name,
    category: product.category,
    quantity: 1,
    unitPaise: product.pricePaise,
    proposedPaise: product.pricePaise,
    costPaise: product.costPaise,
    marginPct: product.marginPct,
  }));

  return {
    id: includeStand ? "prop-desk-bundle" : "prop-desk-single",
    lines,
    totalPaise: lines.reduce((sum, line) => sum + line.unitPaise * line.quantity, 0),
    mandateId: "mnd_immersive",
    createdAt: "2026-01-01T00:00:00.000Z",
  };
}

export function buildDeskMandate({
  maxPerOrderRupees,
  expired,
}: {
  maxPerOrderRupees: number;
  expired: boolean;
}): Mandate {
  return {
    id: "mnd_immersive",
    buyerId: "buyer_immersive",
    issuer: "merchant_immersive",
    signature: "illustrative",
    issuedAt: "2026-01-01T00:00:00.000Z",
    envelope: {
      maxPerOrderPaise: maxPerOrderRupees * 100,
      maxDailyPaise: 2500000,
      allowedCategories: ["Accessories"],
      allowedSkus: [],
      expiry: expired ? "2020-01-01T00:00:00.000Z" : "2099-01-01T00:00:00.000Z",
      currency: "INR",
      issuedAt: "2026-01-01T00:00:00.000Z",
    },
  };
}

export function evaluateDeskOrder({
  includeStand,
  limitRupees,
  expired,
}: {
  includeStand: boolean;
  limitRupees: number;
  expired: boolean;
}): GateVerdict {
  const proposal = buildDeskProposal({ includeStand });
  const mandate = buildDeskMandate({ maxPerOrderRupees: limitRupees, expired });
  const catalog = new Map([
    [
      "lamp",
      {
        pricePaise: STORY_PRODUCTS.lamp.pricePaise,
        costPaise: STORY_PRODUCTS.lamp.costPaise,
        category: STORY_PRODUCTS.lamp.category,
        stock: STORY_PRODUCTS.lamp.stock,
      },
    ],
    [
      "stand",
      {
        pricePaise: STORY_PRODUCTS.stand.pricePaise,
        costPaise: STORY_PRODUCTS.stand.costPaise,
        category: STORY_PRODUCTS.stand.category,
        stock: STORY_PRODUCTS.stand.stock,
      },
    ],
  ]);

  const context: GateContext = {
    catalog,
    rollingDailySpendPaise: 0,
    velocityCount: 1,
    merchantTimezone: "UTC",
  };

  return evaluate(proposal, mandate, context);
}

export const DESK_LIMITS = {
  min: 3000,
  max: 8000,
  step: 500,
  default: 5000,
  below: 3500,
  enough: 5000,
  roomy: 8000,
} as const;

export type TrustCaseId = "over_limit" | "price_changed" | "thin_margin" | "expired_pass";

export type TrustCase = {
  id: TrustCaseId;
  label: string;
  trigger: string;
  protectedSide: "shopper" | "merchant" | "both";
  summary: string;
};

export const TRUST_CASES: TrustCase[] = [
  {
    id: "over_limit",
    label: "Push past the cap",
    trigger: "A cart that costs more than the shopper's limit.",
    protectedSide: "shopper",
    summary: "The shopper's limit is the last word.",
  },
  {
    id: "price_changed",
    label: "Change a price",
    trigger: "A lamp priced above the store's live shelf price.",
    protectedSide: "both",
    summary: "Mercant re-fetches the store price before anything is charged.",
  },
  {
    id: "thin_margin",
    label: "Thin the margin",
    trigger: "A suggestion that would break the store's profit rule.",
    protectedSide: "merchant",
    summary: "The store's minimum margin is checked before the suggestion ships.",
  },
  {
    id: "expired_pass",
    label: "Let the pass expire",
    trigger: "A purchase attempted after permission has timed out.",
    protectedSide: "both",
    summary: "An expired permission cannot be used, even by an AI.",
  },
];

export function evaluateTrustCase(id: TrustCaseId): { verdict: GateVerdict; case: TrustCase } {
  const trustCase = TRUST_CASES.find((item) => item.id === id) ?? TRUST_CASES[0];

  if (id === "over_limit") {
    return {
      verdict: evaluateDeskOrder({ includeStand: true, limitRupees: 3500, expired: false }),
      case: trustCase,
    };
  }

  if (id === "price_changed") {
    const proposal = buildDeskProposal({ includeStand: true });
    proposal.lines[0] = { ...proposal.lines[0], unitPaise: 279900, proposedPaise: 279900 };
    const mandate = buildDeskMandate({ maxPerOrderRupees: 8000, expired: false });
    const catalog = new Map([
      ["lamp", { pricePaise: 249900, costPaise: 179900, category: "Accessories", stock: 24 }],
      ["stand", { pricePaise: 199900, costPaise: 99900, category: "Accessories", stock: 18 }],
    ]);
    const context: GateContext = {
      catalog,
      rollingDailySpendPaise: 0,
      velocityCount: 1,
      merchantTimezone: "UTC",
    };
    return { verdict: evaluate(proposal, mandate, context), case: trustCase };
  }

  if (id === "thin_margin") {
    const proposal = buildDeskProposal({ includeStand: true });
    proposal.lines[0] = { ...proposal.lines[0], marginPct: 8 };
    const mandate = buildDeskMandate({ maxPerOrderRupees: 8000, expired: false });
    const catalog = new Map([
      ["lamp", { pricePaise: 249900, costPaise: 179900, category: "Accessories", stock: 24 }],
      ["stand", { pricePaise: 199900, costPaise: 99900, category: "Accessories", stock: 18 }],
    ]);
    const context: GateContext = {
      catalog,
      rollingDailySpendPaise: 0,
      velocityCount: 1,
      merchantTimezone: "UTC",
    };
    return { verdict: evaluate(proposal, mandate, context), case: trustCase };
  }

  return {
    verdict: evaluateDeskOrder({ includeStand: true, limitRupees: 8000, expired: true }),
    case: trustCase,
  };
}
