/**
 * BV1 / PHASE-BACKEND-VERIFY — BACKEND-COMPLETE re-proof.
 * Tor Verified not claimed · credentials not required for this tip.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import {
  K90_BACKEND_COMPLETE_CLAIMABLE,
  K90_B3_PASS_ARTIFACT_JSON_PATH,
  K90_K87_OPERATOR_ARTIFACT_JSON_PATH,
} from "./k90-b3-pass-and-backend-complete-landed";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("BV1 BACKEND-COMPLETE re-proof", () => {
  it("pins phase · design · non-claims · artifacts still Pass", () => {
    const charter = readText("specs/backend/phase-backend-verify-charter-2026-11.md");
    expect(charter).toContain("PHASE-BACKEND-VERIFY");
    expect(charter).toContain("L-BACKEND-FIRST");
    expect(charter).toContain("L-NO-CREDENTIAL-STALL");
    expect(charter).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const design = readText("specs/backend/bv1-backend-complete-reproof-design-2026-11.md");
    expect(design).toContain("BV1");
    expect(design).toContain("re-proof");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const b3Path = join(REPO_ROOT, K90_B3_PASS_ARTIFACT_JSON_PATH);
    expect(existsSync(b3Path)).toBe(true);
    const b3 = JSON.parse(readFileSync(b3Path, "utf8")) as {
      classification?: string;
    };
    expect(b3.classification).toBe("Pass");

    const k87Path = join(REPO_ROOT, K90_K87_OPERATOR_ARTIFACT_JSON_PATH);
    expect(existsSync(k87Path)).toBe(true);
    const k87 = JSON.parse(readFileSync(k87Path, "utf8")) as {
      b3Pass?: boolean;
      b4Pass?: boolean;
    };
    expect(k87.b3Pass).toBe(true);
    expect(k87.b4Pass).toBe(true);

    expect(K90_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
  });
});
