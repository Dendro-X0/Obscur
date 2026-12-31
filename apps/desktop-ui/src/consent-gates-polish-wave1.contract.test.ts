/**
 * CG1 / T9 — consent gates densify (media device · quarantine export/discard).
 * Soft L3 invent not claimed · AV Pass invent false · SFU video Pass invent false ·
 * Pass invent false · MainShell dump false · GA-defer ACK retained.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  CONSENT_GATES_POLISH_WAVE1_AV_PASS,
  CONSENT_GATES_POLISH_WAVE1_PASS_INVENT,
  CONSENT_GATES_POLISH_WAVE1_STAMP,
} from "./consent-gates-polish-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CG1 / T9 consent gates densify", () => {
  it("stamps cg1 · wires media + quarantine RemasterConfirmDialog · invent demoted · copy theater lab-only", () => {
    expect(CONSENT_GATES_POLISH_WAVE1_STAMP).toBe("cg1");
    expect(CONSENT_GATES_POLISH_WAVE1_PASS_INVENT).toBe(false);
    expect(CONSENT_GATES_POLISH_WAVE1_AV_PASS).toBe(false);

    const media = readText("apps/desktop-ui/src/shell/MediaDeviceConsentDialog.tsx");
    expect(media).toContain("CONSENT_GATES_POLISH_WAVE1_STAMP");
    expect(media).toContain("RemasterConfirmDialog");
    expect(media).toContain("remaster-confirm-dialog--${CONSENT_GATES_POLISH_WAVE1_STAMP}");
    expect(media).toContain("remaster-consent-honesty--cg1");
    expect(media).toContain("data-lab-soak-panel");
    expect(media).toContain("media-device-consent-honesty");
    expect(media).not.toMatch(/from ["']@\/app\/features/);

    const quarantineDialog = readText("apps/desktop-ui/src/quarantine/QuarantineConsentDialog.tsx");
    expect(quarantineDialog).toContain("CONSENT_GATES_POLISH_WAVE1_STAMP");
    expect(quarantineDialog).toContain("RemasterConfirmDialog");
    expect(quarantineDialog).toContain("remaster-confirm-dialog--${CONSENT_GATES_POLISH_WAVE1_STAMP}");
    expect(quarantineDialog).toContain("quarantine-export-confirm");
    expect(quarantineDialog).toContain("quarantine-discard-confirm");
    expect(quarantineDialog).toContain("data-lab-soak-panel");
    expect(quarantineDialog).not.toMatch(/from ["']@\/app\/features/);

    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("QuarantineConsentDialog");
    expect(panel).toContain("quarantine-export-confirm-lab-copy-theater");
    expect(panel).toContain("quarantine-discard-confirm-lab-copy-theater");
    expect(panel).toContain("quarantine-export-confirm-copy-copy");
    expect(panel).toContain("quarantine-discard-confirm-copy-copy");
    expect(panel).toMatch(/sr-only[\s\S]*quarantine-export-confirm-lab-copy-theater|quarantine-export-confirm-lab-copy-theater[\s\S]*sr-only/);
    expect(panel).not.toMatch(/from ["']@\/app\/features/);

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-consent-gates-polish-wave1.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("cg1");
  });

  it("pins CG1 CSS · semantic card/border · no #fff bleach", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".remaster-confirm-dialog--cg1");
    expect(css).toContain(".remaster-consent-honesty--cg1");
    expect(css).toContain("var(--card)");
    expect(css).toContain("var(--border)");
    expect(css).not.toMatch(/\.remaster-confirm-dialog--cg1\s*\{[^}]*background:\s*#fff/s);
  });
});
