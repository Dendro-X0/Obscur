import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  MESSENGER_FIDELITY_WAVE2,
  MESSENGER_FIDELITY_WAVE2_MAINSHELL_DUMP,
  MESSENGER_FIDELITY_WAVE2_NAMED_ASK,
  MESSENGER_FIDELITY_WAVE2_NEXT_CUT_ID,
  MESSENGER_FIDELITY_WAVE2_OLM_CLAIMABLE,
  MESSENGER_FIDELITY_WAVE2_OWNER,
  MESSENGER_FIDELITY_WAVE2_PASS_INVENT,
  MESSENGER_FIDELITY_WAVE2_PROOF_GATE,
  MESSENGER_FIDELITY_WAVE2_SFU_VIDEO_CLAIMABLE,
  MESSENGER_FIDELITY_WAVE2_STAMP,
} from "./messenger-fidelity-wave2";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("messenger fidelity Wave 2 · responsive/motion reclaim · ≠ Pass invent", () => {
  it("pins design · frontend · claimable false", () => {
    const design = "specs/backend/messenger-fidelity-wave2-design-2026-12.md";
    const spec = "docs/frontend-spec-messenger-fidelity-wave2.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-DONOR-VISUAL");
    expect(readText(design)).toContain("L-NO-MAINSHELL");
    expect(readText(spec)).toContain("verify:messenger-fidelity-wave2");
    expect(readText(spec)).toContain("messenger-pane-enter");
    expect(MESSENGER_FIDELITY_WAVE2).toBe(true);
    expect(MESSENGER_FIDELITY_WAVE2_PASS_INVENT).toBe(false);
    expect(MESSENGER_FIDELITY_WAVE2_MAINSHELL_DUMP).toBe(false);
    expect(MESSENGER_FIDELITY_WAVE2_SFU_VIDEO_CLAIMABLE).toBe(false);
    expect(MESSENGER_FIDELITY_WAVE2_OLM_CLAIMABLE).toBe(false);
    expect(MESSENGER_FIDELITY_WAVE2_NAMED_ASK).toBe("messenger fidelity Wave 2");
    expect(MESSENGER_FIDELITY_WAVE2_PROOF_GATE).toBe("verify:messenger-fidelity-wave2");
    expect(MESSENGER_FIDELITY_WAVE2_NEXT_CUT_ID).toBe("NAMED-ASK");
    expect(MESSENGER_FIDELITY_WAVE2_OWNER).toContain("ResponsiveShellFrame");
    expect(MESSENGER_FIDELITY_WAVE2_STAMP).toBe("mf2");
  });

  it("ResponsiveShellFrame + CSS token surfaces · no features dump", () => {
    const frame = readText("apps/desktop-ui/src/donor/ResponsiveShellFrame.tsx");
    expect(frame).toContain('data-obscur-visual="hfr4"');
    expect(frame).toContain("data-messenger-visual");
    expect(frame).toContain("MESSENGER_FIDELITY_WAVE2_STAMP");
    expect(frame).toContain("data-u2-donor");
    expect(frame).not.toMatch(/from ["']@\/app\/features/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("messenger-pane-enter");
    expect(css).toContain("messenger-bubble-enter");
    expect(css).toContain("color-mix(in oklch, var(--card)");
    // MF2 removed hard dark planes on messenger shell (exact legacy values).
    expect(css).not.toContain("background: rgba(12, 16, 20, 0.55)");
    expect(css).not.toContain("background: rgba(20, 26, 34, 0.65)");
    expect(css).not.toContain("background: rgba(12, 16, 20, 0.35)");

    const composer = readText("apps/desktop-ui/src/donor/ComposerDock.tsx");
    expect(composer).toContain('data-messenger-visual="mf2"');
    const empty = readText("apps/desktop-ui/src/donor/EmptyThreadSurface.tsx");
    expect(empty).toContain('data-messenger-visual="mf2"');

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("ResponsiveShellFrame");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("checkpoint · verify wired · four-width cues", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-messenger-fidelity-wave2.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");
    expect(ck).toContain("MainShell dump false");

    expect(readText("package.json")).toContain("\"verify:messenger-fidelity-wave2\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "messenger-fidelity-wave2.contract.test.ts",
    );

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("@media (max-width: 768px)");
    expect(css).toContain("@media (min-width: 1024px)");
    expect(css).toContain("prefers-reduced-motion");
  });
});
