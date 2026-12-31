import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R204 remaster Profiles list count copy", () => {
  it("pins design · multi-profile Pass invent not claimed", () => {
    const design = readText(
      "specs/backend/r204-remaster-profiles-list-count-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r204-remaster-profiles-list-count-copy.md");
    expect(design).toContain("profiles-list-count-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/multi-profile Pass invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("profiles-list-count-copy");
  });

  it("wires Profiles list count copy without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/profiles/ProfilesHonestyPanel.tsx");
    expect(panel).toContain("profiles-list-count-copy");
    expect(panel).toContain("copyMessagePlaintext(text)");
    expect(panel).not.toContain("@/app/features");
  });
});
