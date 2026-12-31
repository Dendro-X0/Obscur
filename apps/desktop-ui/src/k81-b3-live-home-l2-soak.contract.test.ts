/**
 * K81 / #2160 — B3 live home L2 soak harness.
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
  K81_B3_L2_LAB_READINESS_CLAIMABLE,
  K81_B3_L2_SOAK_PATH,
  K81_B3_LIVE_HOME_L2_HARNESS_LANDED,
  K81_B3_NATIVE_UNLOCK_PROVEN,
  K81_LIVE_HOME_PASS_CLAIMABLE,
  K81_NEXT_FREEZE_ROW_ID,
} from "./k81-b3-live-home-l2-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K81 B3 live home L2 soak harness", () => {
  it("pins design · harness · refuse Pass · next B3-L3-NAMED-ASK (tip) · tip surface B3-L3-OPERATOR-SOAK", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k81-b3-live-home-l2-soak-harness-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K81");
    expect(design).toContain("LabReadiness");
    expect(design).toContain("#2161");
    expect(design).not.toMatch(/B3\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    expect(existsSync(join(REPO_ROOT, K81_B3_L2_SOAK_PATH))).toBe(true);
    expect(K81_B3_LIVE_HOME_L2_HARNESS_LANDED).toBe(true);
    expect(K81_B3_L2_LAB_READINESS_CLAIMABLE).toBe(true);
    expect(K81_B3_NATIVE_UNLOCK_PROVEN).toBe(false);
    expect(K81_LIVE_HOME_PASS_CLAIMABLE).toBe(true);
    expect(K78_LIVE_HOME_PASS_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K81_NEXT_FREEZE_ROW_ID).toBe("B3-L3-NAMED-ASK");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
