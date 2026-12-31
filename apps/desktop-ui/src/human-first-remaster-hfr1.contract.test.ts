import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR1 · stranger lab-chrome demotion · ≠ Pass invent", () => {
  it("design + frontend spec", () => {
    const design = "specs/backend/human-first-remaster-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("HFR1");
    expect(readText(design)).toContain("L-STRANGER≠LAB");
    expect(readText(spec)).toContain("data-lab-soak-panel");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr1");
  });

  it("marks ResidualEnv · DemoFace · ContinuityPassReadiness as lab soak", () => {
    expect(readText("apps/desktop-ui/src/settings/ResidualEnvHonestyPanel.tsx")).toContain(
      'data-lab-soak-panel="true"',
    );
    expect(readText("apps/desktop-ui/src/shell/DemoFaceHonestyPanel.tsx")).toContain(
      'data-lab-soak-panel="true"',
    );
    expect(readText("apps/desktop-ui/src/continuity/ContinuityPassReadinessPanel.tsx")).toContain(
      'data-lab-soak-panel="true"',
    );
  });

  it("U4 CSS hides lab soak on demo face · human Settings/Trust/Matrix copy", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain('[data-demo-face="true"] [data-lab-soak-panel="true"]');
    expect(css).toMatch(/HFR1/);
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    // HFR9 owns Settings door lede · human product copy retained
    expect(settings).toContain("HUMAN_FIRST_HFR9_SETTINGS_LEDE");
    expect(settings).not.toMatch(/Soft L3 paused · Continuity Pass not claimed/);
    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trust).toContain("People you trust live here");
    expect(trust).not.toMatch(/relationship_edge/);
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("end-to-end encryption Pass not claimed");
    expect(home).not.toContain("Promote tip · Olm product path wired");
    expect(settings).not.toMatch(/from ["']@\/app\/features/);
    expect(trust).not.toMatch(/from ["']@\/app\/features/);
  });

  it("verify wired", () => {
    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr1\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr1.contract.test.ts",
    );
  });
});
