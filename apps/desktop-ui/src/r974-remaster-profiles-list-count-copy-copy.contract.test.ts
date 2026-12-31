import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R974 remaster Profiles list count copy copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText("specs/backend/r974-remaster-profiles-list-count-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r974-remaster-profiles-list-count-copy-copy.md");
    expect(design).toContain("profiles-list-count-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("profiles-list-count-copy-copy");
  });

  it("wires profiles-list-count-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/profiles/ProfilesHonestyPanel.tsx");
    expect(door).toContain("profiles-list-count-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
