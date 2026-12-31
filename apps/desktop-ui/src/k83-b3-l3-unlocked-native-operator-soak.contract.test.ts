/**
 * K83 / #2162 — B3 L3 unlocked-native operator soak harness.
 * Soft L3 invent not claimed · Tor Verified not claimed · B3 Pass not claimed · backend complete not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K78_LIVE_HOME_PASS_CLAIMABLE } from "./k78-b3-live-home-named-ask-charter";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import {
  K83_B3_L3_ARTIFACT_JSON_PATH,
  K83_B3_L3_OPERATOR_SOAK_HARNESS_LANDED,
  K83_B3_L3_SOAK_PATH,
  K83_B3_NATIVE_UNLOCK_PROVEN,
  K83_FREEZE_B3_PASS_LANDED,
  K83_LIVE_HOME_PASS_CLAIMABLE,
  K83_NEXT_FREEZE_ROW_ID,
} from "./k83-b3-l3-unlocked-native-operator-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K83 B3 L3 unlocked-native operator soak harness", () => {
  it("pins design · harness · refuse Pass · next B4", () => {
    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/k83-b3-l3-unlocked-native-operator-soak-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("K83");
    expect(design).toContain("OperatorHarnessReady");
    expect(design).toContain("native_unlocked");
    expect(design).toContain("#2163");
    expect(design).not.toMatch(/B3\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toContain("L3 operator harness");
    expect(freeze).toContain("L2 LabReadiness ≠ B3 Pass");

    expect(existsSync(join(REPO_ROOT, K83_B3_L3_SOAK_PATH))).toBe(true);
    expect(K83_B3_L3_OPERATOR_SOAK_HARNESS_LANDED).toBe(true);
    expect(K83_LIVE_HOME_PASS_CLAIMABLE).toBe(true);
    expect(K83_FREEZE_B3_PASS_LANDED).toBe(false);
    expect(K83_B3_NATIVE_UNLOCK_PROVEN).toBe(false);
    expect(K78_LIVE_HOME_PASS_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K83_NEXT_FREEZE_ROW_ID).toBe("B4");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K83_B3_L3_ARTIFACT_JSON_PATH).toContain("k83-b3-l3-operator-soak-latest.json");
  });
});
