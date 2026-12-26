"use client";

import { useEffect, useMemo, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/data/products";
import { evaluate, type GateContext } from "@/lib/policy/gate";
import type { GateVerdict, Mandate, Proposal } from "@/lib/policy/types";
import styles from "./mercant-mindmarket.module.css";

/* Integer paise formatter — never use float arithmetic on money */
function formatINR(paise: number): string {
  const rupees = Math.round(paise / 100);
  return `₹${rupees.toLocaleString("en-IN")}`;
}

const BUSINESS_SCENARIOS = [
  {
    id: "starter-brew",
    label: "First home setup",
    request: "I need an easy pour-over starter kit under ₹3,000.",
    baseSku: "p1",
    addOnSkus: ["p14", "p21"],
    note: "Pairs the brewer with exact-fit filters and a single-origin roast — every item clears the store's minimum margin.",
  },
  {
    id: "precision-upgrade",
    label: "Precision upgrade",
    request: "Help me upgrade my morning coffee accuracy under ₹5,500.",
    baseSku: "p1",
    addOnSkus: ["p15", "p14"],
    note: "Adds a 0.1g scale and filters so the customer gets consistent results in one checkout instead of three separate searches.",
  },
  {
    id: "gift-box",
    label: "Gift-ready kit",
    request: "Recommend a thoughtful pour-over gift under ₹8,000.",
    baseSku: "p11",
    addOnSkus: ["p14"],
    note: "Leads with a higher-value centerpiece and adds a low-cost essential while staying under the shopper's stated budget.",
  },
] as const;

const MARGIN_FLOOR_PCT: Record<string, number> = {
  Beans: 35,
  Brewers: 15,
  Grinders: 15,
  Kettles: 15,
  Accessories: 20,
};

function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function BusinessBundleDemo() {
  const [scenarioId, setScenarioId] = useState<string>(BUSINESS_SCENARIOS[0].id);
  const [includeAddOns, setIncludeAddOns] = useState<Record<string, boolean>>({
    p14: true,
    p15: true,
    p21: true,
  });

  const scenario =
    BUSINESS_SCENARIOS.find((s) => s.id === scenarioId) ?? BUSINESS_SCENARIOS[0];
  const baseProduct = getProductById(scenario.baseSku);
  const addOns = useMemo(
    () =>
      scenario.addOnSkus
        .map((id) => getProductById(id))
        .filter((p): p is Product => Boolean(p)),
    [scenario.addOnSkus],
  );

  const selectedItems = useMemo(() => {
    const items: Product[] = [];
    if (baseProduct) items.push(baseProduct);
    for (const item of addOns) {
      if (includeAddOns[item.id] ?? true) items.push(item);
    }
    return items;
  }, [baseProduct, addOns, includeAddOns]);

  const totals = useMemo(() => {
    const totalPaise = selectedItems.reduce((sum, p) => sum + p.pricePaise, 0);
    const totalCostPaise = selectedItems.reduce((sum, p) => sum + p.costPaise, 0);
    const grossProfitPaise = totalPaise - totalCostPaise;
    const blendedMarginPct =
      totalPaise > 0 ? Math.round((grossProfitPaise / totalPaise) * 100) : 0;
    const allClearFloor = selectedItems.every((p) => {
      const floor = MARGIN_FLOOR_PCT[p.category] ?? 20;
      return p.marginPct >= floor;
    });
    return { totalPaise, grossProfitPaise, blendedMarginPct, allClearFloor };
  }, [selectedItems]);

  const basePricePaise = baseProduct?.pricePaise ?? 0;
  const upliftPaise = totals.totalPaise - basePricePaise;

  const toggleAddOn = (id: string) => {
    setIncludeAddOns((prev) => ({ ...prev, [id]: !(prev[id] ?? true) }));
  };

  return (
    <div className={styles.demoShell} id="business-demo">
      <div className={styles.demoTopRow}>
        <div className={styles.demoTabs} role="tablist" aria-label="Sample customer requests">
          {BUSINESS_SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={scenarioId === s.id}
              className={
                styles.demoTab + (scenarioId === s.id ? " " + styles.demoTabActive : "")
              }
              onClick={() => setScenarioId(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <span className={styles.demoLabelPill}>Illustrative catalog preview</span>
      </div>

      <div className={styles.demoRequestBubble}>
        <span className={styles.demoEyebrow}>Customer request</span>
        <p className={styles.demoRequestText}>&ldquo;{scenario.request}&rdquo;</p>
      </div>

      <div className={styles.demoGrid}>
        <div className={styles.demoItemsCol}>
          {baseProduct && (
            <div className={styles.demoProductRow + " " + styles.demoProductBase}>
              <div className={styles.demoProductInfo}>
                <span className={styles.demoProductRole}>Primary match</span>
                <strong className={styles.demoProductName}>{baseProduct.name}</strong>
                <span className={styles.demoProductMeta}>
                  {baseProduct.category} · Margin {baseProduct.marginPct}% (floor{" "}
                  {MARGIN_FLOOR_PCT[baseProduct.category] ?? 20}%)
                </span>
              </div>
              <span className={styles.demoProductPrice}>
                {formatINR(baseProduct.pricePaise)}
              </span>
            </div>
          )}

          {addOns.map((item) => {
            const checked = includeAddOns[item.id] ?? true;
            const floor = MARGIN_FLOOR_PCT[item.category] ?? 20;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleAddOn(item.id)}
                aria-pressed={checked}
                className={
                  styles.demoProductRow +
                  " " +
                  styles.demoProductToggle +
                  (checked ? " " + styles.demoProductSelected : "")
                }
              >
                <span className={styles.demoCheck} aria-hidden="true">
                  {checked ? "✓" : "+"}
                </span>
                <div className={styles.demoProductInfo}>
                  <span className={styles.demoProductRole}>Suggested add-on</span>
                  <strong className={styles.demoProductName}>{item.name}</strong>
                  <span className={styles.demoProductMeta}>
                    {item.category} · Margin {item.marginPct}% (floor {floor}%)
                  </span>
                </div>
                <span className={styles.demoProductPrice}>
                  {formatINR(item.pricePaise)}
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles.demoSummaryCard}>
          <span className={styles.demoEyebrow}>Order &amp; profit check</span>
          <div className={styles.demoMetricBig}>{formatINR(totals.totalPaise)}</div>
          <p className={styles.demoSummaryLine}>
            {upliftPaise > 0
              ? `+${formatINR(upliftPaise)} above single item`
              : "Single item only — toggle add-ons to build a bundle"}
          </p>
          <div className={styles.demoDivider} />
          <dl className={styles.demoStats}>
            <div>
              <dt>Estimated gross margin</dt>
              <dd>{totals.blendedMarginPct}%</dd>
            </div>
            <div>
              <dt>Profit floor status</dt>
              <dd className={totals.allClearFloor ? styles.statusGood : styles.statusStop}>
                {totals.allClearFloor ? "All items clear" : "Needs review"}
              </dd>
            </div>
          </dl>
          <p className={styles.demoNote}>{scenario.note}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   For Shoppers — Real Policy Gate evaluation (inside useEffect)
   ------------------------------------------------------------------ */

type ShopperPresetId = "approved" | "over-budget" | "wrong-category" | "expired";

const SHOPPER_PRESETS: {
  id: ShopperPresetId;
  label: string;
  limitPaise: number;
  summary: string;
}[] = [
  {
    id: "approved",
    label: "Everyday buy",
    limitPaise: 350000,
    summary: "V60 Dripper 02 + Paper Filters (₹2,398) with ₹3,500 limit.",
  },
  {
    id: "over-budget",
    label: "Over budget",
    limitPaise: 200000,
    summary: "Same ₹2,398 order, but with a tighter ₹2,000 limit.",
  },
  {
    id: "wrong-category",
    label: "Restricted item",
    limitPaise: 500000,
    summary: "Order includes coffee beans when only equipment is allowed.",
  },
  {
    id: "expired",
    label: "Expired permission",
    limitPaise: 500000,
    summary: "Spending window ended before checkout was attempted.",
  },
];

const RULE_LABELS: Record<string, string> = {
  mandate_validity: "Permission still valid",
  category_whitelist: "Allowed product type",
  price_source_of_truth: "Verified store price & stock",
  margin_floor: "Store profit rule",
  per_order_cap: "Per-order spending limit",
  rolling_daily_cap: "Daily spending limit",
  velocity: "Hourly order limit",
};

function explainOutcome(verdict: GateVerdict): string {
  if (verdict.outcome === "approved") {
    return "Every rule passed. This simulated request is ready to proceed — no real payment is made here.";
  }
  switch (verdict.determiningRule) {
    case "per_order_cap":
      return "Stopped because the order total is above your per-order spending limit.";
    case "rolling_daily_cap":
      return "Stopped because this would push today's spending past your daily limit.";
    case "category_whitelist":
      return "Stopped because one item is outside the categories you allowed.";
    case "mandate_validity":
      return "Stopped because the spending permission has expired or been turned off.";
    case "price_source_of_truth":
      return "Stopped because the price or stock did not match the store catalog.";
    case "margin_floor":
      return "Stopped because the discount went below the store's minimum profit rule.";
    case "velocity":
      return "Stopped because too many orders were attempted in the last hour.";
    default:
      return verdict.reason ?? "Stopped by purchasing rules.";
  }
}

export function ShopperLimitDemo() {
  const [presetId, setPresetId] = useState<ShopperPresetId>("approved");
  const [limitPaise, setLimitPaise] = useState<number>(350000);
  const [verdict, setVerdict] = useState<GateVerdict | null>(null);

  const selectPreset = (id: ShopperPresetId) => {
    setPresetId(id);
    const preset = SHOPPER_PRESETS.find((p) => p.id === id);
    if (preset) setLimitPaise(preset.limitPaise);
  };

  /* Run the real deterministic Policy Gate inside useEffect to keep Next.js 16 prerendering safe */
  useEffect(() => {
    const p1 = getProductById("p1");
    const p14 = getProductById("p14");
    const p21 = getProductById("p21");
    if (!p1 || !p14 || !p21) return;

    const selected =
      presetId === "wrong-category" ? [p1, p21] : [p1, p14];

    const catalog = new Map(
      selected.map((p) => [
        p.id,
        {
          pricePaise: p.pricePaise,
          costPaise: p.costPaise,
          category: p.category,
          stock: p.stock,
        },
      ]),
    );

    const lines = selected.map((p) => ({
      sku: p.id,
      short: p.name,
      category: p.category,
      quantity: 1,
      unitPaise: p.pricePaise,
      proposedPaise: p.pricePaise,
      costPaise: p.costPaise,
      marginPct: p.marginPct,
    }));

    const totalPaise = lines.reduce((sum, l) => sum + l.unitPaise * l.quantity, 0);
    const nowMs = Date.now();
    const expiryIso =
      presetId === "expired"
        ? new Date(nowMs - 60 * 60 * 1000).toISOString()
        : new Date(nowMs + 24 * 60 * 60 * 1000).toISOString();

    const mandate: Mandate = {
      id: "demo-mandate-1",
      buyerId: "demo-shopper",
      issuer: "mercant-demo-store",
      signature: "simulated-demo-signature",
      issuedAt: new Date(nowMs - 10 * 60 * 1000).toISOString(),
      envelope: {
        maxPerOrderPaise: limitPaise,
        maxDailyPaise: 1000000,
        allowedCategories:
          presetId === "wrong-category"
            ? ["Brewers", "Accessories"]
            : ["Brewers", "Accessories", "Beans"],
        allowedSkus: [],
        expiry: expiryIso,
        currency: "INR",
        issuedAt: new Date(nowMs - 10 * 60 * 1000).toISOString(),
      },
    };

    const proposal: Proposal = {
      id: `demo-prop-${presetId}`,
      lines,
      totalPaise,
      mandateId: mandate.id,
      createdAt: new Date(nowMs).toISOString(),
    };

    const ctx: GateContext = {
      catalog,
      rollingDailySpendPaise: 120000,
      velocityCount: 1,
      merchantTimezone: "Asia/Kolkata",
    };

    const timerId = window.setTimeout(() => {
      setVerdict(evaluate(proposal, mandate, ctx));
    }, 0);
    return () => window.clearTimeout(timerId);
  }, [presetId, limitPaise]);

  const orderTotalPaise = presetId === "wrong-category" ? 189900 + 74900 : 189900 + 49900;
  const approved = verdict?.outcome === "approved";

  return (
    <div className={styles.demoShell} id="shopper-demo">
      <div className={styles.demoTopRow}>
        <div className={styles.demoTabs} role="tablist" aria-label="Sample purchase checks">
          {SHOPPER_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={presetId === p.id}
              className={
                styles.demoTab + (presetId === p.id ? " " + styles.demoTabActive : "")
              }
              onClick={() => selectPreset(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <span className={styles.demoLabelPill}>Live rule check · No real payment</span>
      </div>

      <div className={styles.demoGrid}>
        <div className={styles.shopperControlPanel}>
          <div className={styles.sliderHeader}>
            <label htmlFor="mercant-budget-slider" className={styles.demoEyebrow}>
              Your per-order spending limit
            </label>
            <span className={styles.sliderValue}>{formatINR(limitPaise)}</span>
          </div>
          <input
            id="mercant-budget-slider"
            type="range"
            min={100000}
            max={600000}
            step={10000}
            value={limitPaise}
            onChange={(e) => setLimitPaise(Number(e.target.value))}
            className={styles.budgetSlider}
          />
          <div className={styles.sliderScale}>
            <span>₹1,000</span>
            <span>Order: {formatINR(orderTotalPaise)}</span>
            <span>₹6,000</span>
          </div>

          <ul className={styles.ruleChecklist} aria-label="Checked rules">
            {(verdict?.rules ?? []).map((rule) => (
              <li key={rule.rule} className={styles.ruleRow}>
                <span
                  className={
                    styles.ruleBadge +
                    " " +
                    (rule.result === "passed" ? styles.rulePassed : styles.ruleFailed)
                  }
                >
                  {rule.result === "passed" ? "Pass" : "Stop"}
                </span>
                <span className={styles.ruleName}>
                  {RULE_LABELS[rule.rule] ?? rule.rule}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={
            styles.verdictCard +
            " " +
            (approved ? styles.verdictApproved : styles.verdictBlocked)
          }
          role="status"
          aria-live="polite"
        >
          <span className={styles.verdictStamp}>
            {approved ? "Allowed to buy" : "Purchase stopped"}
          </span>
          <div className={styles.demoMetricBig}>{formatINR(orderTotalPaise)}</div>
          <p className={styles.verdictReason}>
            {verdict ? explainOutcome(verdict) : "Checking your spending rules…"}
          </p>
          <p className={styles.verdictFoot}>
            Evaluated live by Mercant&apos;s deterministic policy engine. Simulated request
            only — no real payment is processed.
          </p>
        </div>
      </div>
    </div>
  );
}
