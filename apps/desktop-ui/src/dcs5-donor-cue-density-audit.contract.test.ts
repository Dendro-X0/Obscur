import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DCS5_DONOR_CUE_DENSITY_AUDIT,
  DCS5_DONOR_CUE_DENSITY_AUDIT_AESTHETIC_INVENT,
  DCS5_DONOR_CUE_DENSITY_AUDIT_ASK_ENV,
  DCS5_DONOR_CUE_DENSITY_AUDIT_GA_CLAIMABLE_INVENT,
  DCS5_DONOR_CUE_DENSITY_AUDIT_LIVE_UX_CLAIM_UNPAID,
  DCS5_DONOR_CUE_DENSITY_AUDIT_NAMED_ASK,
  DCS5_DONOR_CUE_DENSITY_AUDIT_OWNER,
  DCS5_DONOR_CUE_DENSITY_AUDIT_PARENTS,
  DCS5_DONOR_CUE_DENSITY_AUDIT_PASS_INVENT,
  DCS5_DONOR_CUE_DENSITY_AUDIT_PROOF_GATE,
  DCS5_DONOR_CUE_DENSITY_AUDIT_SOFT_L3_INVENT,
  DCS5_DONOR_CUE_DENSITY_AUDIT_STAMP,
  DCS5_DONOR_CUE_DENSITY_INVENT_PACKS_REFUSED,
  DCS5_DONOR_CUE_DENSITY_LAWS,
  DCS5_DONOR_CUE_DENSITY_QUALITIES,
  evaluateDcs5DonorCueDensityAudit,
} from "./dcs5-donor-cue-density-audit";
import { DEFAULT_COMPLETION_SEQUENCE_NEXT } from "./default-completion-sequence";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("DCS5 · donor-cue density audit · invent aesthetic false", () => {
  it("pins design · laws · invent packs · classifier · next DCS6", () => {
    const design = "specs/backend/dcs5-donor-cue-density-audit-design-2026-12.md";
    const spec = "docs/frontend-spec-dcs5-donor-cue-density-audit.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-14-dcs5-donor-cue-density-audit.md";
    const north = "docs/program/remaster-ui-north-star-2026-12.md";
    const stranger = "docs/program/stranger-first-impression-law-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("DCS5");
    expect(readText(spec)).toContain("verify:dcs5-donor-cue-density-audit");
    expect(readText(north)).toContain("Migrate");
    expect(readText(north)).toMatch(/invent/i);
    expect(readText(stranger)).toContain("L-DONOR-NOT-INVENT");

    expect(DCS5_DONOR_CUE_DENSITY_AUDIT).toBe(true);
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_STAMP).toBe("dcs5");
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_PASS_INVENT).toBe(false);
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_AESTHETIC_INVENT).toBe(false);
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_SOFT_L3_INVENT).toBe(false);
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_GA_CLAIMABLE_INVENT).toBe(false);
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_ASK_ENV).toBe(false);
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_LIVE_UX_CLAIM_UNPAID).toBe(true);
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_NAMED_ASK).toContain("DCS5");
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_PROOF_GATE).toBe(
      "verify:dcs5-donor-cue-density-audit",
    );
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_OWNER).toContain(
      "dcs5-donor-cue-density-audit",
    );
    expect(DCS5_DONOR_CUE_DENSITY_LAWS).toContain("L-DONOR-NOT-INVENT");
    expect(DCS5_DONOR_CUE_DENSITY_LAWS).toContain("L-STRANGER-FIRST");
    expect(DCS5_DONOR_CUE_DENSITY_QUALITIES).toContain("contemporary");
    expect(DCS5_DONOR_CUE_DENSITY_QUALITIES).toContain("refined");
    expect(DCS5_DONOR_CUE_DENSITY_INVENT_PACKS_REFUSED).toContain(
      "purple_on_white_glow",
    );
    expect(DCS5_DONOR_CUE_DENSITY_INVENT_PACKS_REFUSED).toContain(
      "fff_bleach_dark_mode",
    );
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_PARENTS).toContain(
      "remaster-ui-north-star-2026-12",
    );

    const audit = evaluateDcs5DonorCueDensityAudit();
    expect(audit.dcs5).toBe(true);
    expect(audit.l1FileAuditReady).toBe(true);
    expect(audit.liveUxClaimReady).toBe(false);
    expect(audit.classification).toBe("Blocked");
    expect(audit.blockReason).toBe("live_ux_claim_unpaid");
    expect(audit.aestheticInvent).toBe(false);
    expect(audit.passInvent).toBe(false);

    expect(DEFAULT_COMPLETION_SEQUENCE_NEXT).toBe("HOLD");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:dcs5-donor-cue-density-audit");
  });

  it("hallmark floor · remaster densify CSS refuses #fff bleach invent packs", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("≠ invent aesthetic");
    expect(css).not.toMatch(/background:\s*#F4F1EA/i);
    expect(css).not.toMatch(/from-purple-500|to-indigo-600/);
    expect(css).not.toMatch(/box-shadow:\s*0 0 \d+px\s+(?:#a?\d*[fF]{2}|purple)/);
    // Densify bands must not hard-fill with bleach white on scoped remaster panels.
    expect(css).not.toMatch(
      /\.settings-section--sip1[^{]*\{[^}]*background:\s*#fff/s,
    );
    expect(css).not.toMatch(
      /\.network-stage-header--nwp1\s*\{[^}]*background:\s*#fff/s,
    );
  });
});
