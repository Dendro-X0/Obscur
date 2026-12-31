/**
 * K90 / #2170 — B3 Pass + backend complete Landed.
 * Tor Verified not claimed · PARKED bands remain.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import {
  K78_FREEZE_B3_PASS_LANDED,
  K78_LIVE_HOME_PASS_CLAIMABLE,
} from "./k78-b3-live-home-named-ask-charter";
import { K79_FREEZE_B4_PASS_LANDED } from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import {
  K90_B3_PASS_AND_BACKEND_COMPLETE_TIP,
  K90_B3_PASS_ARTIFACT_JSON_PATH,
  K90_BACKEND_COMPLETE_CLAIMABLE,
  K90_FREEZE_B3_PASS_LANDED,
  K90_FREEZE_B4_PASS_LANDED,
  K90_K87_OPERATOR_ARTIFACT_JSON_PATH,
  K90_LIVE_HOME_PASS_CLAIMABLE,
  K90_NEXT_FREEZE_ROW_ID,
  K90_REMAINING_NAMED_ASK_PASS_IDS,
} from "./k90-b3-pass-and-backend-complete-landed";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K90 B3 Pass + backend complete Landed", () => {
  it("pins design · artifacts Pass · B3+B4 Landed · backend complete · Tor still refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k90-b3-pass-and-backend-complete-landed-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K90");
    expect(design).toContain("B3 Pass Landed");
    expect(design).toContain("backend complete claimable");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const b3Path = join(REPO_ROOT, K90_B3_PASS_ARTIFACT_JSON_PATH);
    expect(existsSync(b3Path)).toBe(true);
    const b3 = JSON.parse(readFileSync(b3Path, "utf8")) as {
      classification?: string;
      b3LiveHomePassClaimable?: boolean;
      hostKind?: string;
    };
    expect(b3.classification).toBe("Pass");
    expect(b3.b3LiveHomePassClaimable).toBe(true);
    expect(b3.hostKind).toBe("native_unlocked");

    const k87Path = join(REPO_ROOT, K90_K87_OPERATOR_ARTIFACT_JSON_PATH);
    expect(existsSync(k87Path)).toBe(true);
    const k87 = JSON.parse(readFileSync(k87Path, "utf8")) as {
      b3Pass?: boolean;
      b4Pass?: boolean;
    };
    expect(k87.b3Pass).toBe(true);
    expect(k87.b4Pass).toBe(true);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toMatch(/\|\s*\*\*B3\*\*.*\*\*Landed\*\*/);
    expect(freeze).toMatch(/\|\s*\*\*B4\*\*.*\*\*Landed\*\*/);
    expect(freeze).toContain("BACKEND-COMPLETE");

    expect(K90_B3_PASS_AND_BACKEND_COMPLETE_TIP).toBe(true);
    expect(K90_FREEZE_B3_PASS_LANDED).toBe(true);
    expect(K90_LIVE_HOME_PASS_CLAIMABLE).toBe(true);
    expect(K78_FREEZE_B3_PASS_LANDED).toBe(true);
    expect(K78_LIVE_HOME_PASS_CLAIMABLE).toBe(true);
    expect(K90_FREEZE_B4_PASS_LANDED).toBe(true);
    expect(K79_FREEZE_B4_PASS_LANDED).toBe(true);
    expect(K90_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K90_NEXT_FREEZE_ROW_ID).toBe("BACKEND-COMPLETE");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect([...K90_REMAINING_NAMED_ASK_PASS_IDS]).toEqual([]);
  });
});
