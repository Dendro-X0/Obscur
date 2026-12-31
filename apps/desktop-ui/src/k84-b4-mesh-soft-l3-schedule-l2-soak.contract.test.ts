/**
 * K84 / #2163 — B4 mesh Soft L3 schedule L2 soak harness.
 * Soft L3 invent not claimed · Tor Verified not claimed · B4 Pass not claimed · backend complete not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K79_SOFT_L3_PASS_CLAIMABLE } from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import {
  K84_B4_DUAL_DEVICE_MESH_L2_PROVEN,
  K84_B4_L2_ARTIFACT_JSON_PATH,
  K84_B4_L2_LAB_READINESS_CLAIMABLE,
  K84_B4_L2_SOAK_PATH,
  K84_B4_MESH_SOFT_L3_L2_HARNESS_LANDED,
  K84_FREEZE_B4_PASS_LANDED,
  K84_MESH_SCHEDULE_PASS_CLAIMABLE,
  K84_NEXT_FREEZE_ROW_ID,
  K84_SOFT_L3_PASS_CLAIMABLE,
} from "./k84-b4-mesh-soft-l3-schedule-l2-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K84 B4 mesh Soft L3 schedule L2 soak harness", () => {
  it("pins design · harness · refuse Pass · next B4-MESH-NAMED-ASK", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k84-b4-mesh-soft-l3-schedule-l2-soak-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K84");
    expect(design).toContain("LabReadiness");
    expect(design).toContain("B4-MESH-NAMED-ASK");
    expect(design).toContain("#2164");
    expect(design).not.toMatch(/Soft L3\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/B4\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toContain("B4 L2");

    expect(existsSync(join(REPO_ROOT, K84_B4_L2_SOAK_PATH))).toBe(true);
    expect(K84_B4_MESH_SOFT_L3_L2_HARNESS_LANDED).toBe(true);
    expect(K84_B4_L2_LAB_READINESS_CLAIMABLE).toBe(true);
    expect(K84_B4_DUAL_DEVICE_MESH_L2_PROVEN).toBe(false);
    expect(K84_SOFT_L3_PASS_CLAIMABLE).toBe(true);
    expect(K84_MESH_SCHEDULE_PASS_CLAIMABLE).toBe(true);
    expect(K84_FREEZE_B4_PASS_LANDED).toBe(true);
    expect(K79_SOFT_L3_PASS_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K84_NEXT_FREEZE_ROW_ID).toBe("B4-MESH-NAMED-ASK");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K84_B4_L2_ARTIFACT_JSON_PATH).toContain("k84-b4-mesh-soft-l3-schedule-l2-soak-latest.json");
  });
});
