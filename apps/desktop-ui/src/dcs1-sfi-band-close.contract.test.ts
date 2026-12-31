import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DCS1_SFI_BAND_CLOSED_WAVES,
  DCS1_SFI_BAND_CLOSE,
  DCS1_SFI_BAND_CLOSE_ASK_ENV,
  DCS1_SFI_BAND_CLOSE_GA_CLAIMABLE_INVENT,
  DCS1_SFI_BAND_CLOSE_NAMED_ASK,
  DCS1_SFI_BAND_CLOSE_OWNER,
  DCS1_SFI_BAND_CLOSE_PARENTS,
  DCS1_SFI_BAND_CLOSE_PASS_INVENT,
  DCS1_SFI_BAND_CLOSE_PROOF_GATE,
  DCS1_SFI_BAND_CLOSE_SOFT_L3_INVENT,
  DCS1_SFI_BAND_CLOSE_STAMP,
} from "./dcs1-sfi-band-close";
import { DEFAULT_COMPLETION_SEQUENCE_NEXT } from "./default-completion-sequence";
import { STRANGER_FIRST_IMPRESSION_WAVE15_MATRIX } from "./stranger-first-impression-wave15-matrix";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("DCS1 · SFI residual band practical close", () => {
  it("pins design · closed waves · invent false · advances to DCS2", () => {
    const design = "specs/backend/dcs1-sfi-band-close-design-2026-12.md";
    const spec = "docs/frontend-spec-dcs1-sfi-band-close.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-14-dcs1-sfi-band-close.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("DCS1");
    expect(readText(spec)).toContain("verify:dcs1-sfi-band-close");
    expect(DCS1_SFI_BAND_CLOSE).toBe(true);
    expect(DCS1_SFI_BAND_CLOSE_STAMP).toBe("dcs1");
    expect(DCS1_SFI_BAND_CLOSE_PASS_INVENT).toBe(false);
    expect(DCS1_SFI_BAND_CLOSE_GA_CLAIMABLE_INVENT).toBe(false);
    expect(DCS1_SFI_BAND_CLOSE_SOFT_L3_INVENT).toBe(false);
    expect(DCS1_SFI_BAND_CLOSE_ASK_ENV).toBe(false);
    expect(DCS1_SFI_BAND_CLOSE_NAMED_ASK).toContain("DCS1");
    expect(DCS1_SFI_BAND_CLOSE_PROOF_GATE).toBe("verify:dcs1-sfi-band-close");
    expect(DCS1_SFI_BAND_CLOSE_OWNER).toContain("stranger-first-impression-law");
    expect(DCS1_SFI_BAND_CLOSED_WAVES).toContain("SFI15");
    expect(DCS1_SFI_BAND_CLOSED_WAVES).toContain("SFI3");
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_MATRIX).toBe(true);
    expect(DEFAULT_COMPLETION_SEQUENCE_NEXT).toBe("HOLD");
    for (const parent of DCS1_SFI_BAND_CLOSE_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }

    const law = readText("docs/program/stranger-first-impression-law-2026-12.md");
    expect(law).toContain("SFI1–SFI15");
    expect(law).toMatch(/practical close|band close|further screenshot depth named/i);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:dcs1-sfi-band-close");
  });
});
