import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1654 remaster Profiles profiles active id value copy copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1654-remaster-profiles-profiles-active-id-value-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1654-remaster-profiles-profiles-active-id-value-copy-copy.md");
    expect(design).toContain("profiles-active-id-value-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("profiles-active-id-value-copy-copy");
  });

  it("wires profiles-active-id-value-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/profiles/ProfilesHonestyPanel.tsx");
    expect(door).toContain("profiles-active-id-value-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
