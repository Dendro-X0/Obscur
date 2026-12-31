import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R144 remaster Settings message search clear", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r144-remaster-settings-message-search-clear-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r144-remaster-settings-message-search-clear.md");
    expect(design).toContain("settings-message-search-clear");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-message-search-clear");
  });

  it("wires Settings message search clear without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-message-search-clear");
    expect(door).toContain("setSearchQuery(\"\")");
    expect(door).toContain("setSearchHits([])");
    expect(door).not.toContain("@/app/features");
  });
});
