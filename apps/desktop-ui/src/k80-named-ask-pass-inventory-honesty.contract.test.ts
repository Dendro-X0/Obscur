/**
 * K80 / #2156 — NAMED-ASK-PASS inventory / backend-complete honesty.
 * Soft L3 invent not claimed · Tor Verified not claimed · B3/B4 Pass not claimed · backend complete not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import {
  K80_BACKEND_COMPLETE_CLAIMABLE,
  K80_FREEZE_CHARTER_SURFACE_CLOSED,
  K80_NAMED_ASK_PASS_INVENTORY,
  K80_NAMED_ASK_PASS_INVENTORY_LANDED,
  K80_NEXT_FREEZE_ROW_ID,
  K80_PARKED_OUT_OF_BACKEND_DONE,
  K80_REMAINING_NAMED_ASK_PASS_IDS,
} from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K80 NAMED-ASK-PASS inventory / backend-complete honesty", () => {
  it("pins design · inventory · refuse backend complete · next U-BAND", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k80-named-ask-pass-inventory-honesty-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K80");
    expect(design).toContain("U-BAND");
    expect(design).toContain("#2157");
    expect(design).toContain("U18");
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/B3\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/B4\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("charter surface closed");
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toContain("backend complete");
    expect(freeze).not.toMatch(/backend complete\s*\*\*true\*\*/);
    expect(freeze).toMatch(/\|\s*\*\*B3\*\*.*\*\*Landed\*\*/);
    expect(freeze).toMatch(/\|\s*\*\*B4\*\*.*\*\*Landed\*\*/);

    expect(K80_NAMED_ASK_PASS_INVENTORY_LANDED).toBe(true);
    expect(K80_FREEZE_CHARTER_SURFACE_CLOSED).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K80_NEXT_FREEZE_ROW_ID).toBe("U-BAND"); // historical tip next at K80 land
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect([...K80_REMAINING_NAMED_ASK_PASS_IDS]).toEqual([]);
    expect(K80_NAMED_ASK_PASS_INVENTORY.B3.passClaimable).toBe(true);
    expect(K80_NAMED_ASK_PASS_INVENTORY.B3.passLanded).toBe(true);
    expect(K80_NAMED_ASK_PASS_INVENTORY.B4.passClaimable).toBe(true);
    expect(K80_NAMED_ASK_PASS_INVENTORY.B4.passLanded).toBe(true);
    expect(K80_PARKED_OUT_OF_BACKEND_DONE).toContain("Tor Verified");
    expect(K80_PARKED_OUT_OF_BACKEND_DONE).toContain("productionDhtPass");
  });
});
