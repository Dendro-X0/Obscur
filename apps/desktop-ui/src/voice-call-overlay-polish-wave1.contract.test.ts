/**
 * T12 / FV1 — voice / call overlay densify.
 * Soft L3 invent not claimed · SFU video Pass false · AV Pass invent false · Pass invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  VOICE_CALL_OVERLAY_POLISH_WAVE1_AV_PASS_INVENT,
  VOICE_CALL_OVERLAY_POLISH_WAVE1_PASS_INVENT,
  VOICE_CALL_OVERLAY_POLISH_WAVE1_SFU_VIDEO_PASS,
  VOICE_CALL_OVERLAY_POLISH_WAVE1_STAMP,
} from "./voice-call-overlay-polish-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("T12 / FV1 voice call overlay densify", () => {
  it("stamps t12 · product chrome + lab soak · invent demoted", () => {
    expect(VOICE_CALL_OVERLAY_POLISH_WAVE1_STAMP).toBe("t12");
    expect(VOICE_CALL_OVERLAY_POLISH_WAVE1_PASS_INVENT).toBe(false);
    expect(VOICE_CALL_OVERLAY_POLISH_WAVE1_SFU_VIDEO_PASS).toBe(false);
    expect(VOICE_CALL_OVERLAY_POLISH_WAVE1_AV_PASS_INVENT).toBe(false);

    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    expect(dock).toContain("VOICE_CALL_OVERLAY_POLISH_WAVE1_STAMP");
    expect(dock).toContain("voice-call-overlay--${VOICE_CALL_OVERLAY_POLISH_WAVE1_STAMP}");
    expect(dock).toContain("voice-call-overlay");
    expect(dock).toContain('data-testid="voice-dock-peer"');
    expect(dock).toContain('data-testid="voice-dock-phase"');
    expect(dock).toContain('data-testid="voice-dock-duration"');
    expect(dock).toContain('data-testid="voice-dock-accept"');
    expect(dock).toContain('data-testid="voice-dock-end"');
    expect(dock).toContain('data-testid="voice-dock-mute-audio"');
    expect(dock).toContain("data-lab-soak-panel");
    expect(dock).not.toMatch(/from ["']@\/app\/features/);

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-fv1-practical-close.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("t12");
    expect(readText(tip)).toContain("densify CLOSED practical");
  });

  it("pins T12 CSS · semantic card/border/muted · no #fff bleach", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".voice-call-overlay--t12");
    expect(css).toContain("var(--card)");
    expect(css).toContain("var(--border)");
    expect(css).toContain("var(--muted-foreground)");
    expect(css).toContain("var(--background)");
    expect(css).toContain(".dark .voice-call-overlay--t12");
    expect(css).not.toMatch(/\.voice-call-overlay--t12\s*\{[^}]*background:\s*#fff/s);
  });
});
