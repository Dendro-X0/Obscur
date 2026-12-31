/**
 * GA-defer ACK — signed package · claimables remain false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GA_DEFER_ACK,
  GA_DEFER_ACK_ASK_ENV,
  GA_DEFER_ACK_BANDS,
  GA_DEFER_ACK_COLD_RUN_CLAIMABLE,
  GA_DEFER_ACK_COMPANY_DC_VERIFIED,
  GA_DEFER_ACK_DATE,
  GA_DEFER_ACK_GA_CLAIMABLE,
  GA_DEFER_ACK_NAMED_ASK,
  GA_DEFER_ACK_OLM_CLAIMABLE,
  GA_DEFER_ACK_PACKAGE,
  GA_DEFER_ACK_PROOF_GATE,
  GA_DEFER_ACK_RESOAK,
  GA_DEFER_ACK_SFU_VIDEO_CLAIMABLE,
  GA_DEFER_ACK_SIGNED,
  GA_DEFER_ACK_STAMP,
} from "./ga-defer-ack";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA-defer ACK · signed · invent false", () => {
  it("pins signed package · checklist · claimables false · no ENV", () => {
    expect(GA_DEFER_ACK).toBe(true);
    expect(GA_DEFER_ACK_SIGNED).toBe(true);
    expect(GA_DEFER_ACK_STAMP).toBe("ga-defer-ack");
    expect(GA_DEFER_ACK_DATE).toBe("2026-12-12");
    expect(GA_DEFER_ACK_NAMED_ASK).toBe("maintainer 签 GA-defer");
    expect(GA_DEFER_ACK_PROOF_GATE).toBe("verify:ga-defer-ack");
    expect(GA_DEFER_ACK_OLM_CLAIMABLE).toBe(false);
    expect(GA_DEFER_ACK_SFU_VIDEO_CLAIMABLE).toBe(false);
    expect(GA_DEFER_ACK_COMPANY_DC_VERIFIED).toBe(false);
    expect(GA_DEFER_ACK_COLD_RUN_CLAIMABLE).toBe(false);
    expect(GA_DEFER_ACK_GA_CLAIMABLE).toBe(false);
    expect(GA_DEFER_ACK_ASK_ENV).toBe(false);
    expect(GA_DEFER_ACK_RESOAK).toBe(false);
    expect([...GA_DEFER_ACK_BANDS]).toEqual(["GA4", "GA5", "GA6", "GA10"]);

    expect(existsSync(join(REPO_ROOT, GA_DEFER_ACK_PACKAGE))).toBe(true);
    const pkg = readText(GA_DEFER_ACK_PACKAGE);
    expect(pkg).toContain("ACK'D");
    expect(pkg).toContain("maintainer 签 GA-defer");
    expect(pkg).toContain("Signed: Maintainer");
    expect(pkg).toContain("Date: 2026-12-12");
    expect(pkg).not.toContain("unsigned");

    for (const draft of [
      "docs/handoffs/ga4-olm-ga-defer-ack-draft-2026-12.md",
      "docs/handoffs/ga5-sfu-ga-defer-ack-draft-2026-12.md",
      "docs/handoffs/ga6-company-dc-ga-defer-ack-draft-2026-12.md",
    ]) {
      expect(existsSync(join(REPO_ROOT, draft))).toBe(true);
      expect(readText(draft)).toContain("ACK'D");
      expect(readText(draft)).toContain("2026-12-12");
    }

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA-defer (ACK)");
    expect(checklist).toContain("gaClaimable");
    expect(checklist).not.toContain("ready (unsigned)");

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-ga-defer-ack.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("ACK'D");
    expect(readText(tip)).toContain("gaClaimable false");
  });
});
