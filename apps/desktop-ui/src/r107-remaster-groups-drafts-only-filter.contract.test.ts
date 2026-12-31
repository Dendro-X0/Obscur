import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R107 remaster Groups drafts-only list filter", () => {
  it("pins design · Soft L3 / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r107-remaster-groups-drafts-only-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r107-remaster-groups-drafts-only-filter.md");
    expect(design).toContain("groups-drafts-only");
    expect(design).toContain("listGroupComposerDraftIds");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-drafts-only");
  });

  it("wires drafts-only without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-drafts-only");
    expect(door).toContain("showDraftsOnly");
    expect(door).toContain("listGroupComposerDraftIds");
    expect(door).not.toContain("@/app/features");
  });
});
