/**
 * K82 / #2161 — B3 L3 unlocked-native named-ask charter.
 * Soft L3 invent not claimed · Tor Verified not claimed · B3 Pass not claimed · backend complete not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K78_LIVE_HOME_PASS_CLAIMABLE } from "./k78-b3-live-home-named-ask-charter";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import { K81_B3_NATIVE_UNLOCK_PROVEN } from "./k81-b3-live-home-l2-soak";
import {
  K82_B3_L3_EXIT_GATES,
  K82_B3_L3_REMASTER_EVIDENCE_PATHS,
  K82_B3_L3_UNLOCKED_NATIVE_NAMED_ASK_CHARTER_LANDED,
  K82_B3_NATIVE_UNLOCK_PROVEN,
  K82_FREEZE_B3_PASS_LANDED,
  K82_LIVE_HOME_PASS_CLAIMABLE,
  K82_NEXT_FREEZE_ROW_ID,
} from "./k82-b3-l3-unlocked-native-named-ask-charter";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K82 B3 L3 unlocked-native named-ask charter", () => {
  it("pins design · charter Landed · Pass false · next B3-L3-OPERATOR-SOAK", () => {
    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/k82-b3-l3-unlocked-native-named-ask-charter-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("K82");
    expect(design).toContain("unlocked-native");
    expect(design).toContain("named-ask");
    expect(design).toContain("#2162");
    expect(design).toContain("G4");
    expect(design).toContain("G5");
    expect(design).not.toMatch(/B3\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toContain("L3 charter");
    expect(freeze).toContain("L2 LabReadiness ≠ B3 Pass");

    expect(K82_B3_L3_UNLOCKED_NATIVE_NAMED_ASK_CHARTER_LANDED).toBe(true);
    expect(K82_LIVE_HOME_PASS_CLAIMABLE).toBe(true);
    expect(K82_FREEZE_B3_PASS_LANDED).toBe(false);
    expect(K82_B3_NATIVE_UNLOCK_PROVEN).toBe(false);
    expect(K81_B3_NATIVE_UNLOCK_PROVEN).toBe(false);
    expect(K78_LIVE_HOME_PASS_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K82_NEXT_FREEZE_ROW_ID).toBe("B3-L3-OPERATOR-SOAK");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K82_B3_L3_EXIT_GATES).toEqual([
      "G1_send",
      "G2_persist_inbound",
      "G3_home_list",
      "G4_native_unlock",
      "G5_soak_artifact",
    ]);
  });

  it("pins remaster L3 evidence paths", () => {
    for (const rel of K82_B3_L3_REMASTER_EVIDENCE_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
  });
});
