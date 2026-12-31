import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R131 remaster Settings section filter clear", () => {
  it("pins design · Soft L3 / Continuity / live mesh invent not claimed", () => {
    const design = readText(
      "specs/backend/r131-remaster-settings-section-filter-clear-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r131-remaster-settings-section-filter-clear.md");
    expect(design).toContain("settings-section-filter-clear");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-section-filter-clear");
  });

  it("wires filter clear without MainShell dump", () => {
    const nav = readText("apps/desktop-ui/src/settings/SettingsSectionNav.tsx");
    expect(nav).toContain("settings-section-filter-clear");
    expect(nav).toContain("setSectionFilter(\"\")");
    expect(nav).not.toContain("@/app/features");
  });
});
