import { afterEach, describe, expect, it } from "vitest";
import { getPolicySigningSecret } from "@/lib/policy/receipt";

describe("getPolicySigningSecret", () => {
  const original = process.env.POLICY_SIGNING_SECRET;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.POLICY_SIGNING_SECRET;
    } else {
      process.env.POLICY_SIGNING_SECRET = original;
    }
  });

  it("throws when POLICY_SIGNING_SECRET is unset", () => {
    delete process.env.POLICY_SIGNING_SECRET;
    expect(() => getPolicySigningSecret()).toThrow(/POLICY_SIGNING_SECRET/);
  });

  it("throws when POLICY_SIGNING_SECRET is whitespace only", () => {
    process.env.POLICY_SIGNING_SECRET = "   ";
    expect(() => getPolicySigningSecret()).toThrow(/POLICY_SIGNING_SECRET/);
  });

  it("returns the configured secret value when set", () => {
    process.env.POLICY_SIGNING_SECRET = "unit-test-secret-value";
    expect(getPolicySigningSecret()).toBe("unit-test-secret-value");
  });
});
