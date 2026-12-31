import { describe, expect, it } from "vitest";
import { evaluateResidualEnvPresence } from "./residual-env-product-path-tip";

describe("residual env presence classifier", () => {
  it("marks both residuals missing by default fixture", () => {
    const catalog = evaluateResidualEnvPresence({
      matrixPasswordPresent: false,
      privateDcOperatorUrlPresent: false,
      matrixTokenPresent: true,
      matrixHsPresent: true,
    });
    expect(catalog.missingCount).toBe(2);
    expect(catalog.askPassword).toBe(false);
    expect(catalog.p4iPassClaimable).toBe(false);
    expect(catalog.dualLoginClaimable).toBe(false);
    expect(catalog.honesty).toContain("≠ ask PASSWORD");
    expect(catalog.honesty).toContain("Atom A");
    expect(catalog.rows.every((row) => row.passClaimableFromPresence === false)).toBe(true);
  });

  it("presence of keys still refuses Pass invent", () => {
    const catalog = evaluateResidualEnvPresence({
      matrixPasswordPresent: true,
      privateDcOperatorUrlPresent: true,
    });
    expect(catalog.missingCount).toBe(0);
    expect(catalog.p4iPassClaimable).toBe(false);
    expect(catalog.dualLoginClaimable).toBe(false);
    expect(catalog.rows[0]?.law).toContain("dualLoginClaimable false");
    expect(catalog.rows[1]?.law).toContain("≠ invent P4i Pass");
  });
});
