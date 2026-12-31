import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R14 remaster Settings section nav", () => {
  it("pins design + frontend spec · Soft L3 Fixed not claimed", () => {
    const design = readText("specs/backend/r14-remaster-settings-section-nav-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r14-remaster-settings-section-nav.md");
    expect(design).toContain("verify:r14");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not** claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-section-nav");
    expect(spec).toContain("settings-section-tab-{id}");
  });

  it("wires section tablist without PWA Settings dump", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const nav = readText("apps/desktop-ui/src/settings/SettingsSectionNav.tsx");
    const catalog = readText("apps/desktop-ui/src/settings/settings-section-catalog.ts");
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(nav).toContain("settings-section-nav");
    expect(nav).toContain("settings-section-tab-");
    expect(settings).toContain("SettingsSectionNav");
    expect(settings).toContain("settings-section-identity");
    expect(settings).toContain("settings-section-privacy");
    expect(settings).toContain("settings-section-matrix");
    expect(settings).toContain("MatrixSessionDoor");
    expect(settings).not.toContain("@/app/features");
    expect(catalog).toContain('id: "identity"');
    expect(catalog).toContain('id: "privacy"');
    expect(catalog).toContain('id: "matrix"');
    expect(catalog).toContain('id: "network"');
    expect(css).toContain(".settings-section-nav");
  });
});
