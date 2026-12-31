import { describe, expect, it } from "vitest";
import { isT3HdcEnvelope } from "./is-t3-hdc-envelope";

describe("isT3HdcEnvelope", () => {
  it("rejects chat plaintext and CRM bodies", () => {
    expect(isT3HdcEnvelope("hello peer")).toBe(false);
    expect(isT3HdcEnvelope("obscur.trust.invite.v1:{\"v\":1}")).toBe(false);
    expect(isT3HdcEnvelope("")).toBe(false);
  });

  it("accepts base64 wire with T3 magic", () => {
    // T3\x01 + padding bytes → base64
    const bytes = new Uint8Array(24);
    bytes[0] = 0x54;
    bytes[1] = 0x33;
    bytes[2] = 0x01;
    const b64 = btoa(String.fromCharCode(...bytes));
    expect(isT3HdcEnvelope(b64)).toBe(true);
  });
});
