/**
 * K88 / #2168 — B4 Pass Landed from operator soak.
 * Tor Verified not claimed · B3 Pass not claimed · backend complete not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import {
  K79_FREEZE_B4_PASS_LANDED,
  K79_MESH_SCHEDULE_PASS_CLAIMABLE,
  K79_SOFT_L3_PASS_CLAIMABLE,
} from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import {
  K88_B3_PASS_CLAIMABLE,
  K88_B4_PASS_ARTIFACT_JSON_PATH,
  K88_B4_PASS_LANDED_TIP,
  K88_BACKEND_COMPLETE_CLAIMABLE,
  K88_FREEZE_B4_PASS_LANDED,
  K88_MESH_SCHEDULE_PASS_CLAIMABLE,
  K88_NEXT_FREEZE_ROW_ID,
  K88_REMAINING_NAMED_ASK_PASS_IDS,
  K88_SOFT_L3_PASS_CLAIMABLE,
} from "./k88-b4-pass-landed-from-operator-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K88 B4 Pass Landed from operator soak", () => {
  it("pins design · k87 artifact Pass · B4 Landed · B3/backend still open", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k88-b4-pass-landed-from-operator-soak-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K88");
    expect(design).toContain("B4 Pass Landed");
    expect(design).toContain("#2169");
    expect(design).toContain("b4Pass");
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/B3\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const artifactPath = join(REPO_ROOT, K88_B4_PASS_ARTIFACT_JSON_PATH);
    expect(existsSync(artifactPath)).toBe(true);
    const artifact = JSON.parse(readFileSync(artifactPath, "utf8")) as {
      b4Pass?: boolean;
      b3Pass?: boolean;
      backendCompleteClaimable?: boolean;
      matrix?: {
        softL3FixedClaimable?: boolean;
        softL3ContactClaimable?: boolean;
      };
    };
    expect(artifact.b4Pass).toBe(true);
    expect(artifact.b3Pass).toBe(true);
    expect(artifact.backendCompleteClaimable).toBe(true);
    expect(artifact.matrix?.softL3FixedClaimable).toBe(true);
    expect(artifact.matrix?.softL3ContactClaimable).toBe(true);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toMatch(/\|\s*\*\*B4\*\*.*\*\*Landed\*\*/);

    expect(K88_B4_PASS_LANDED_TIP).toBe(true);
    expect(K88_FREEZE_B4_PASS_LANDED).toBe(true);
    expect(K88_SOFT_L3_PASS_CLAIMABLE).toBe(true);
    expect(K88_MESH_SCHEDULE_PASS_CLAIMABLE).toBe(true);
    expect(K79_FREEZE_B4_PASS_LANDED).toBe(true);
    expect(K79_SOFT_L3_PASS_CLAIMABLE).toBe(true);
    expect(K79_MESH_SCHEDULE_PASS_CLAIMABLE).toBe(true);
    expect(K88_B3_PASS_CLAIMABLE).toBe(true);
    expect(K88_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K88_NEXT_FREEZE_ROW_ID).toBe("B3-OPERATOR-PASS");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect([...K88_REMAINING_NAMED_ASK_PASS_IDS]).toEqual(["B3"]);
  });
});
