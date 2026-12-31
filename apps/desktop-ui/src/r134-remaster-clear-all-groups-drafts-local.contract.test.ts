import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R134 remaster clear all Groups composer drafts locally", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud drafts invent not claimed", () => {
    const design = readText(
      "specs/backend/r134-remaster-clear-all-groups-drafts-local-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r134-remaster-clear-all-groups-drafts-local.md");
    expect(design).toContain("groups-clear-drafts");
    expect(design).toContain("clearAllGroupComposerDrafts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-clear-drafts");
  });

  it("wires clear drafts without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/groups/group-composer-drafts.ts");
    expect(door).toContain("groups-clear-drafts");
    expect(door).toContain("clearAllGroupComposerDrafts");
    expect(helper).toContain("clearAllGroupComposerDrafts");
    expect(door).not.toContain("@/app/features");
  });
});
