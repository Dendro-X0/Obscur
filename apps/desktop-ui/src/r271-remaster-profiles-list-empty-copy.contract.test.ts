import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R271 remaster Profiles list empty copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r271-remaster-profiles-list-empty-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r271-remaster-profiles-list-empty-copy.md");
    expect(design).toContain("profiles-list-empty-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("profiles-list-empty-copy");
  });

  it("wires profiles-list-empty-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/profiles/ProfilesHonestyPanel.tsx");
    expect(door).toContain("profiles-list-empty-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
