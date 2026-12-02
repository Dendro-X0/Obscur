import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { evaluateRemasterDemoFace } from "./shell/remaster-demo-face";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("U-demo remaster stranger face contract", () => {
  it("design + frontend spec lock demo face · no MainShell", () => {
    const design = readText("specs/backend/u-demo-remaster-stranger-face-design-2026-11.md");
    const spec = readText("docs/frontend-spec-u-demo-remaster-stranger-face.md");
    expect(design).toContain("data-demo-face");
    expect(design).toContain("isRemasterDemoFace");
    expect(design).toMatch(/MainShell/);
    expect(spec).toContain("OBSCUR_REMASTER_COPY_CHROME");
    expect(spec).toContain("Copy / Copy-copy");
  });

  it("App binds data-demo-face · CSS hides copy chrome · Settings panel", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    const css = readText("apps/desktop-ui/src/styles.css");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const panel = readText("apps/desktop-ui/src/shell/DemoFaceHonestyPanel.tsx");
    expect(app).toContain("evaluateRemasterDemoFace");
    expect(app).toContain("data-demo-face=");
    expect(app).toContain("demoFace={remasterDemoFace.demoFace}");
    expect(css).toContain('[data-demo-face="true"]');
    expect(css).toContain('[data-testid$="-copy"]');
    expect(settings).toContain("DemoFaceHonestyPanel");
    expect(panel).toContain("data-demo-face-active");
    expect(app).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("default evaluate hides copy chrome", () => {
    const state = evaluateRemasterDemoFace();
    expect(state.demoFace).toBe(true);
    expect(state.copyChromeVisible).toBe(false);
  });
});
