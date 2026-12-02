import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("RF3 further faces · Tor panel kit + Continuity summary stamp", () => {
  it("design locks kit polish · no MessageBubble cue-mine · no invent Pass", () => {
    const design = readText(
      "specs/backend/rf3-product-visual-further-faces-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-rf3-product-visual-further-faces.md");
    expect(design).toContain("TorPreferencePanel");
    expect(design).toContain("ContinuitySummaryStrip");
    expect(design).toContain("verify:rf3-visual");
    expect(design).toContain("MessageBubble");
    expect(design).toContain("≠ invent");
    expect(spec).toContain("tor-preference");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Tor panel uses ui-kit · rf3 stamp · keeps Moat/PT copy · no auth-button", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(panel).toContain('data-obscur-visual="rf3"');
    expect(panel).toContain('@dweb/ui-kit/button');
    expect(panel).toContain("tor-moat-guide-copy");
    expect(panel).toContain("tor-pt-guide-panel-copy");
    expect(panel).toContain("formatMoatGuideStepsPlaintext");
    expect(panel).toContain("copyMessagePlaintext");
    expect(panel).not.toContain("auth-button");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Continuity summary strip stamps hfr3 (RF3 supersede) · honesty retained", () => {
    const strip = readText(
      "apps/desktop-ui/src/continuity/ContinuitySummaryStrip.tsx",
    );
    expect(strip).toContain('data-obscur-visual="hfr3"');
    expect(strip).toContain("continuity-summary-strip");
    expect(strip).toContain("Continuity Pass not claimed");
    expect(strip).toContain("Soft L3 invent not claimed");
  });

  it("FP1 SoftL3 contact retained · Continuity readiness HFR1 · SoftL3Fixed rp1 · RF2 home", () => {
    const contact = readText(
      "apps/desktop-ui/src/trust/SoftL3ContactReadinessPanel.tsx",
    );
    const continuity = readText(
      "apps/desktop-ui/src/continuity/ContinuityPassReadinessPanel.tsx",
    );
    const fixed = readText(
      "apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx",
    );
    const home = readText(
      "apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx",
    );
    expect(contact).toContain('data-obscur-visual="fp1"');
    expect(continuity).toContain('data-obscur-visual="hfr1"');
    expect(fixed).toMatch(
      /data-obscur-visual=\{SL3F_VISUAL_STAMP\}|data-obscur-visual="(rp1|sl3f)"/,
    );
    expect(home).toContain('data-obscur-visual="rf2"');
  });
});
