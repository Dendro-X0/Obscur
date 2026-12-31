import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R136 remaster Groups drafts count chrome", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud drafts invent not claimed", () => {
    const design = readText(
      "specs/backend/r136-remaster-groups-drafts-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r136-remaster-groups-drafts-count-chrome.md");
    expect(design).toContain("groups-drafts-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-drafts-count");
  });

  it("wires drafts count without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-drafts-count");
    expect(door).toContain("draftScopeIds.length");
    expect(door).not.toContain("@/app/features");
  });
});
