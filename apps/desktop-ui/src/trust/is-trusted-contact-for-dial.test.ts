/**
 * Pending invite ≠ contact · dial gated on Accept.
 * Soft L3 invent not claimed · ≠ AV Pass.
 */

import { describe, expect, it } from "vitest";
import { isTrustedContactForDial } from "./ports";

describe("isTrustedContactForDial", () => {
  it("allows trusted and muted only", () => {
    expect(isTrustedContactForDial("trusted")).toBe(true);
    expect(isTrustedContactForDial("muted")).toBe(true);
  });

  it("refuses pending / none / blocked / removed / absent", () => {
    expect(isTrustedContactForDial("pending")).toBe(false);
    expect(isTrustedContactForDial("none")).toBe(false);
    expect(isTrustedContactForDial("blocked")).toBe(false);
    expect(isTrustedContactForDial("removed")).toBe(false);
    expect(isTrustedContactForDial(null)).toBe(false);
    expect(isTrustedContactForDial(undefined)).toBe(false);
  });
});
