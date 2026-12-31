/**
 * K87 / #2166 — OPERATOR-PASS runbook.
 * Soft L3 invent not claimed · Tor Verified not claimed · B3/B4 Pass not claimed · backend complete not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import {
  K87_BACKEND_COMPLETE_CLAIMABLE,
  K87_B3_PASS_CLAIMABLE,
  K87_B4_MESH_SCHEDULE_PASS_CLAIMABLE,
  K87_B4_SOFT_L3_PASS_CLAIMABLE,
  K87_L1_HARNESS_SURFACE_CLOSED,
  K87_NEXT_FREEZE_ROW_ID,
  K87_OPERATOR_PASS_ARTIFACT_JSON_PATH,
  K87_OPERATOR_PASS_ENV_GATES,
  K87_OPERATOR_PASS_RUNBOOK_LANDED,
  K87_OPERATOR_PASS_SCRIPT_PATH,
} from "./k87-operator-pass-runbook";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K87 OPERATOR-PASS runbook", () => {
  it("pins design · script · refuse Pass · next OPERATOR-PASS", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k87-operator-pass-runbook-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K87");
    expect(design).toContain("OPERATOR-PASS");
    expect(design).toContain("env-gated");
    expect(design).toContain("#2167");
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
    expect(freeze).toContain("operator runbook");
    expect(freeze).toContain("L1 harness surface closed");

    expect(existsSync(join(REPO_ROOT, K87_OPERATOR_PASS_SCRIPT_PATH))).toBe(true);
    expect(K87_OPERATOR_PASS_RUNBOOK_LANDED).toBe(true);
    expect(K87_L1_HARNESS_SURFACE_CLOSED).toBe(true);
    expect(K87_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K87_B3_PASS_CLAIMABLE).toBe(true);
    expect(K87_B4_SOFT_L3_PASS_CLAIMABLE).toBe(true);
    expect(K87_B4_MESH_SCHEDULE_PASS_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K87_NEXT_FREEZE_ROW_ID).toBe("OPERATOR-PASS"); // historical tip next at K87 land
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K87_OPERATOR_PASS_ENV_GATES).toContain("OBSCUR_B4_MESH_DUAL");
    expect(K87_OPERATOR_PASS_ARTIFACT_JSON_PATH).toContain("k87-operator-pass-soak-latest.json");
  });
});
