import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R93 remaster Settings section filter", () => {
  it("pins design · Soft L3 / Continuity / live mesh invent not claimed", () => {
    const design = readText(
      "specs/backend/r93-remaster-settings-section-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r93-remaster-settings-section-filter.md");
    expect(design).toContain("settings-section-filter");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-section-filter");
  });

  it("wires section filter without MainShell dump", () => {
    const nav = readText("apps/desktop-ui/src/settings/SettingsSectionNav.tsx");
    expect(nav).toContain("settings-section-filter");
    expect(nav).toContain("filterSettingsSections");
    expect(nav).not.toContain("@/app/features");
  });
});
