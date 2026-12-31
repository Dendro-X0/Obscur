/**
 * K85 / #2164 — B4 mesh dual-device named-ask / operator soak harness.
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
  K85_B4_DUAL_DEVICE_MESH_L2_PROVEN,
  K85_B4_MESH_DUAL_DEVICE_OPERATOR_HARNESS_LANDED,
  K85_B4_OPERATOR_ARTIFACT_JSON_PATH,
  K85_B4_OPERATOR_SOAK_PATH,
  K85_FREEZE_B4_PASS_LANDED,
  K85_MESH_SCHEDULE_PASS_CLAIMABLE,
  K85_NEXT_FREEZE_ROW_ID,
  K85_SOFT_L3_PASS_CLAIMABLE,
} from "./k85-b4-mesh-dual-device-named-ask-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K85 B4 mesh dual-device named-ask / operator soak harness", () => {
  it("pins design · harness · refuse Pass · next NAMED-ASK-PASS", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k85-b4-mesh-dual-device-named-ask-soak-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K85");
    expect(design).toContain("OperatorHarnessReady");
    expect(design).toContain("mesh_dual_device");
    expect(design).toContain("NAMED-ASK-PASS");
    expect(design).toContain("#2165");
    expect(design).not.toMatch(/Soft L3\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/B4\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toContain("mesh operator harness");

    expect(existsSync(join(REPO_ROOT, K85_B4_OPERATOR_SOAK_PATH))).toBe(true);
    expect(K85_B4_MESH_DUAL_DEVICE_OPERATOR_HARNESS_LANDED).toBe(true);
    expect(K85_B4_DUAL_DEVICE_MESH_L2_PROVEN).toBe(false);
    expect(K85_SOFT_L3_PASS_CLAIMABLE).toBe(true);
    expect(K85_MESH_SCHEDULE_PASS_CLAIMABLE).toBe(true);
    expect(K85_FREEZE_B4_PASS_LANDED).toBe(true);
    expect(K79_SOFT_L3_PASS_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K85_NEXT_FREEZE_ROW_ID).toBe("NAMED-ASK-PASS");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K85_B4_OPERATOR_ARTIFACT_JSON_PATH).toContain(
      "k85-b4-mesh-dual-device-operator-soak-latest.json",
    );
  });
});
