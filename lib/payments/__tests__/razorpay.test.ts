import crypto from "crypto";
import { describe, expect, it } from "vitest";
import { verifyWebhookSignature } from "@/lib/payments/razorpay";

describe("verifyWebhookSignature", () => {
  const secret = "test-webhook-secret-12345";
  const payload = JSON.stringify({ event: "payment.captured", id: "evt_1" });
  const validSig = crypto.createHmac("sha256", secret).update(payload).digest("hex");

  it("returns true for a valid HMAC-SHA256 signature", () => {
    expect(verifyWebhookSignature(payload, validSig, secret)).toBe(true);
  });

  it("returns false for a 1-byte tampered payload", () => {
    const tampered = payload.replace("evt_1", "evt_2");
    expect(verifyWebhookSignature(tampered, validSig, secret)).toBe(false);
  });

  it("returns false for an empty signature without throwing RangeError", () => {
    expect(() => verifyWebhookSignature(payload, "", secret)).not.toThrow();
    expect(verifyWebhookSignature(payload, "", secret)).toBe(false);
  });

  it("returns false for a wrong-length signature without throwing RangeError", () => {
    expect(() => verifyWebhookSignature(payload, "invalid-short", secret)).not.toThrow();
    expect(verifyWebhookSignature(payload, "invalid-short", secret)).toBe(false);
  });
});
