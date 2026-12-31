/**
 * K78 / #2154 — B3 live home named-ask charter.
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed · backend complete not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import {
  K78_B3_EXIT_GATES,
  K78_B3_LIVE_HOME_NAMED_ASK_CHARTER_LANDED,
  K78_B3_REMASTER_EVIDENCE_PATHS,
  K78_FREEZE_B3_PASS_LANDED,
  K78_LIVE_HOME_PASS_CLAIMABLE,
  K78_NEXT_FREEZE_ROW_ID,
} from "./k78-b3-live-home-named-ask-charter";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K78 B3 live home named-ask charter", () => {
  it("pins design · charter Landed · Pass false · K71 next U-BAND", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k78-b3-live-home-named-ask-charter-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K78");
    expect(design).toContain("named-ask");
    expect(design).toContain("B3");
    expect(design).toContain("#2155");
    expect(design).toContain("G1");
    expect(design).toContain("G5");
    expect(design).not.toMatch(/live home Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/B3\s*\*\*Landed\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("**B3**");
    expect(freeze).toContain("charter");
    expect(freeze).toMatch(/\|\s*\*\*B3\*\*.*\*\*Landed\*\*/);
    expect(freeze).toContain("BACKEND-COMPLETE");

    expect(K78_B3_LIVE_HOME_NAMED_ASK_CHARTER_LANDED).toBe(true);
    expect(K78_LIVE_HOME_PASS_CLAIMABLE).toBe(true);
    expect(K78_FREEZE_B3_PASS_LANDED).toBe(true);
    expect(K78_NEXT_FREEZE_ROW_ID).toBe("B4");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K78_B3_EXIT_GATES).toEqual([
      "G1_send",
      "G2_persist_inbound",
      "G3_home_list",
      "G4_native_unlock",
      "G5_soak_artifact",
    ]);
  });

  it("pins remaster evidence paths for future named-ask soak", () => {
    for (const rel of K78_B3_REMASTER_EVIDENCE_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
  });
});
