import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  REOPEN_ABANDONED_M5_BANDS_TIP,
  REOPEN_ABANDONED_NAMED_ASK,
  REOPEN_ABANDONED_NEXT_CUT_ID,
  REOPEN_ABANDONED_PROOF_GATE,
  REOPEN_MATRIX_PROMOTE_BAND,
  REOPEN_MATRIX_PROMOTE_PASS_CLAIMABLE,
  REOPEN_OLM_CLAIMABLE,
  REOPEN_PWA_PRODUCT_FACE,
  REOPEN_SDK_PASS_CLAIMABLE,
  REOPEN_SFU_VIDEO_BAND,
  REOPEN_SFU_VIDEO_PASS_CLAIMABLE,
  REOPEN_TOR_VERIFIED_BAND,
  REOPEN_TOR_VERIFIED_PASS_CLAIMABLE,
} from "./reopen-abandoned-m5-bands";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("reopen ABANDONED M5 bands", () => {
  it("pins umbrella · band reopen · Pass invent false · PWA not reopened", () => {
    const umbrella = readText(
      "specs/backend/reopen-abandoned-m5-bands-charter-2026-12.md",
    );
    const matrix = readText(
      "specs/backend/matrix-promote-reopen-charter-2026-12.md",
    );
    const sfu = readText(
      "specs/backend/sfu-video-reopen-charter-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-reopen-abandoned-m5-bands.md");

    expect(umbrella).toContain("reopen ABANDONED");
    expect(umbrella).toContain("REOPENED");
    expect(umbrella).toContain("≠ invent Pass");
    expect(umbrella).toContain("olmClaimable");
    expect(umbrella).not.toMatch(/olmClaimable\s*=\s*true/);
    expect(umbrella).toContain("sfuVideoClaimable");
    expect(umbrella).toContain("PWA");
    expect(matrix).toContain("REOPENED");
    expect(matrix).toContain("olmClaimable=false");
    expect(sfu).toContain("REOPENED");
    expect(sfu).toContain("sfuVideoClaimable=false");
    expect(spec).toContain("verify:reopen-abandoned-m5");

    expect(REOPEN_ABANDONED_M5_BANDS_TIP).toBe(true);
    expect(REOPEN_MATRIX_PROMOTE_BAND).toBe(true);
    expect(REOPEN_TOR_VERIFIED_BAND).toBe(true);
    expect(REOPEN_SFU_VIDEO_BAND).toBe(true);
    expect(REOPEN_PWA_PRODUCT_FACE).toBe(false);
    expect(REOPEN_MATRIX_PROMOTE_PASS_CLAIMABLE).toBe(false);
    expect(REOPEN_TOR_VERIFIED_PASS_CLAIMABLE).toBe(false);
    expect(REOPEN_SFU_VIDEO_PASS_CLAIMABLE).toBe(false);
    expect(REOPEN_OLM_CLAIMABLE).toBe(false);
    expect(REOPEN_SDK_PASS_CLAIMABLE).toBe(false);
    expect(REOPEN_ABANDONED_NAMED_ASK).toBe("reopen ABANDONED");
    expect(REOPEN_ABANDONED_PROOF_GATE).toBe("verify:reopen-abandoned-m5");
    expect(REOPEN_ABANDONED_NEXT_CUT_ID).toBe("NAMED-ASK");
  });

  it("stamps abandon docs REOPENED · checkpoint · scripts without MainShell", () => {
    const matrixAbandon = readText(
      "specs/backend/matrix-promote-abandon-2026-11-28.md",
    );
    const sfuAbandon = readText(
      "specs/backend/sfu-video-abandon-2026-11-28.md",
    );
    const torAbandon = readText(
      "specs/backend/tor-verified-abandon-2026-11-28.md",
    );
    const queue = readText("docs/program/solo-large-batch-queue-2026-12.md");
    const handoff = readText("docs/handoffs/current-session.md");
    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-reopen-abandoned-m5.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);

    expect(matrixAbandon).toMatch(/\*\*REOPENED\*\*/);
    expect(matrixAbandon).toContain("reopen ABANDONED");
    expect(sfuAbandon).toMatch(/\*\*REOPENED\*\*/);
    expect(sfuAbandon).toContain("reopen ABANDONED");
    expect(torAbandon).toContain("reopen ABANDONED");
    expect(queue).toContain("REOPENED");
    expect(queue).toContain("Matrix promote");
    expect(queue).toContain("SFU video");
    expect(queue).not.toMatch(/M5 SFU video \/ Tor Verified \/ Matrix promote \| ABANDONED/);
    expect(handoff).toContain("REOPENED");
    expect(handoff).toContain("reopen ABANDONED");
    expect(ck).toContain("REOPENED");
    expect(ck).toContain("≠ invent Pass");
    expect(ck).toContain("olmClaimable");
    expect(ck).not.toMatch(/from ["']@\/app\/features/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:reopen-abandoned-m5");
    expect(rootPkg).toContain("verify:reopen-abandoned-m5");
  });
});
