/**
 * K79 / #2155 — B4 mesh / Soft L3 schedule named-ask charter.
 * Soft L3 invent not claimed · Tor Verified not claimed · mesh Pass not claimed · backend complete not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import {
  K79_B4_EXIT_GATES,
  K79_B4_MESH_SOFT_L3_NAMED_ASK_CHARTER_LANDED,
  K79_B4_PWA_LAB_RESIDUAL_PATHS,
  K79_B4_REMASTER_EVIDENCE_PATHS,
  K79_FREEZE_B4_PASS_LANDED,
  K79_MESH_SCHEDULE_PASS_CLAIMABLE,
  K79_NEXT_FREEZE_ROW_ID,
  K79_SOFT_L3_PASS_CLAIMABLE,
} from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K79 B4 mesh / Soft L3 schedule named-ask charter", () => {
  it("pins design · charter Landed · Pass false · next U-BAND", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k79-b4-mesh-soft-l3-schedule-named-ask-charter-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K79");
    expect(design).toContain("named-ask");
    expect(design).toContain("B4");
    expect(design).toContain("#2156");
    expect(design).toContain("G1");
    expect(design).toContain("G5");
    expect(design).not.toMatch(/Soft L3\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/B4\s*\*\*Landed\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toContain("charter");
    expect(freeze).toMatch(/\|\s*\*\*B4\*\*.*\*\*Landed\*\*/);

    expect(K79_B4_MESH_SOFT_L3_NAMED_ASK_CHARTER_LANDED).toBe(true);
    expect(K79_SOFT_L3_PASS_CLAIMABLE).toBe(true);
    expect(K79_MESH_SCHEDULE_PASS_CLAIMABLE).toBe(true);
    expect(K79_FREEZE_B4_PASS_LANDED).toBe(true);
    expect(K79_NEXT_FREEZE_ROW_ID).toBe("NAMED-ASK-PASS");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K79_B4_EXIT_GATES).toEqual([
      "G1_scope_freeze",
      "G2_kernel_callable",
      "G3_soft_l3_schedule_face",
      "G4_dual_device_mesh_l2",
      "G5_soak_artifact",
    ]);
  });

  it("pins remaster evidence + PWA lab residual paths", () => {
    for (const rel of K79_B4_REMASTER_EVIDENCE_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
    for (const rel of K79_B4_PWA_LAB_RESIDUAL_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
  });
});
