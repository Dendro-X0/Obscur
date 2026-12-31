import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE8_AV_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE8_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE8_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE8_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE8_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE8_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE8_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE8_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE8_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE8_SFU_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE8_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE8_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE8_SURFACES,
  STRANGER_FIRST_IMPRESSION_WAVE8_VOICE,
} from "./stranger-first-impression-wave8-voice";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI8 · stranger Voice residual · Soft L3 / hitch invent laundry demoted", () => {
  it("pins design · invent false", () => {
    const design = "specs/backend/stranger-first-impression-wave8-voice-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave8-voice.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave8-voice.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI8");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave8");
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_VOICE).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_AV_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_SFU_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_NAMED_ASK).toBe(
      "stranger first impression Wave 8 Voice",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave8",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_OWNER).toContain("VoiceDock");
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_STAMP).toBe("sfi8");
    expect(STRANGER_FIRST_IMPRESSION_WAVE8_SURFACES).toContain("voice-dock--sfi8");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE8_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires VoiceDock demoFace · stranger hitch/end · PTH pass · CSS · package", () => {
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    expect(dock).toContain("voice-dock--sfi8");
    expect(dock).toContain("STRANGER_FIRST_IMPRESSION_WAVE8_STAMP");
    expect(dock).toContain("Waiting for peer…");
    expect(dock).toContain("strangerFace");
    expect(dock).toContain("demoFace?: boolean");

    const endReason = readText("apps/desktop-ui/src/voice/voice-call-end-reason.ts");
    expect(endReason).toContain("strangerFace");
    expect(endReason).toContain("No answer");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("<VoiceDock");
    expect(home).toContain("demoFace={props.demoFace}");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("voice-dock--sfi8");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave8");
  });
});
