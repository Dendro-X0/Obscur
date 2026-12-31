/**
 * K86 / #2165 — NAMED-ASK-PASS honesty refresh.
 * Soft L3 invent not claimed · Tor Verified not claimed · B3/B4 Pass not claimed · backend complete not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import {
  K86_BACKEND_COMPLETE_CLAIMABLE,
  K86_L1_HARNESS_SURFACE_CLOSED,
  K86_NAMED_ASK_PASS_HONESTY_REFRESH_LANDED,
  K86_NAMED_ASK_PASS_INVENTORY,
  K86_NEXT_FREEZE_ROW_ID,
  K86_PARKED_OUT_OF_BACKEND_DONE,
  K86_REMAINING_NAMED_ASK_PASS_IDS,
} from "./k86-named-ask-pass-honesty-refresh";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K86 NAMED-ASK-PASS honesty refresh", () => {
  it("pins design · inventory · refuse Pass · next OPERATOR-PASS", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k86-named-ask-pass-honesty-refresh-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K86");
    expect(design).toContain("OPERATOR-PASS");
    expect(design).toContain("#2166");
    expect(design).toContain("native_unlocked");
    expect(design).toContain("mesh_dual_device");
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/B3\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/B4\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toContain("L1 harness surface closed");
    expect(freeze).toContain("L2 LabReadiness ≠ B3 Pass");

    expect(K86_NAMED_ASK_PASS_HONESTY_REFRESH_LANDED).toBe(true);
    expect(K86_L1_HARNESS_SURFACE_CLOSED).toBe(true);
    expect(K86_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect([...K86_REMAINING_NAMED_ASK_PASS_IDS]).toEqual([]);
    expect(K86_NAMED_ASK_PASS_INVENTORY.B3.passClaimable).toBe(true);
    expect(K86_NAMED_ASK_PASS_INVENTORY.B3.passLanded).toBe(true);
    expect(K86_NAMED_ASK_PASS_INVENTORY.B3.l2HarnessLanded).toBe(true);
    expect(K86_NAMED_ASK_PASS_INVENTORY.B3.operatorHarnessLanded).toBe(true);
    expect(K86_NAMED_ASK_PASS_INVENTORY.B4.passLanded).toBe(true);
    expect(K86_NAMED_ASK_PASS_INVENTORY.B4.l2HarnessLanded).toBe(true);
    expect(K86_NAMED_ASK_PASS_INVENTORY.B4.operatorHarnessLanded).toBe(true);
    expect(K86_NAMED_ASK_PASS_INVENTORY.B4.softL3PassClaimable).toBe(true);
    expect(K86_PARKED_OUT_OF_BACKEND_DONE).toContain("Tor Verified");
    expect(K86_NEXT_FREEZE_ROW_ID).toBe("OPERATOR-PASS"); // historical tip next at K86 land
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
