import { describe, expect, it } from "vitest";
import {
  DESK_TOTAL_PAISE,
  deskBlendedMargin,
  evaluateDeskOrder,
  evaluateTrustCase,
  TRUST_CASES,
} from "./policy";

describe("immersive desk policy demos", () => {
  it("uses the real desk bundle total", () => {
    expect(DESK_TOTAL_PAISE).toBe(449800);
  });

  it("reports blended margins from the real line costs", () => {
    expect(deskBlendedMargin(false)).toBe(28);
    expect(deskBlendedMargin(true)).toBe(38);
  });

  it("approves a bundle inside the shopper limit", () => {
    const verdict = evaluateDeskOrder({ includeStand: true, limitRupees: 5000, expired: false });
    expect(verdict.outcome).toBe("approved");
    expect(verdict.totalPaise).toBe(449800);
  });

  it("stops a bundle that crosses the shopper limit", () => {
    const verdict = evaluateDeskOrder({ includeStand: true, limitRupees: 3500, expired: false });
    expect(verdict.outcome).toBe("blocked");
    expect(verdict.determiningRule).toBe("per_order_cap");
  });

  it("stops an expired permission before checking the limit", () => {
    const verdict = evaluateDeskOrder({ includeStand: true, limitRupees: 8000, expired: true });
    expect(verdict.outcome).toBe("blocked");
    expect(verdict.determiningRule).toBe("mandate_validity");
  });
});

describe("immersive trust scenarios", () => {
  it("covers all four trust cases", () => {
    expect(TRUST_CASES).toHaveLength(4);
  });

  it("stops a cart over the shopper cap", () => {
    expect(evaluateTrustCase("over_limit").verdict.determiningRule).toBe("per_order_cap");
  });

  it("stops a changed store price", () => {
    expect(evaluateTrustCase("price_changed").verdict.determiningRule).toBe("price_source_of_truth");
  });

  it("stops a margin below the store floor", () => {
    expect(evaluateTrustCase("thin_margin").verdict.determiningRule).toBe("margin_floor");
  });

  it("stops an expired permission", () => {
    expect(evaluateTrustCase("expired_pass").verdict.determiningRule).toBe("mandate_validity");
  });
});
