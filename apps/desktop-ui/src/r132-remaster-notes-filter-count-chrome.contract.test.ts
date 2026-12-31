import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R132 remaster notes filter count chrome", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud notes invent not claimed", () => {
    const design = readText(
      "specs/backend/r132-remaster-notes-filter-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r132-remaster-notes-filter-count-chrome.md");
    expect(design).toContain("chats-notes-count");
    expect(design).toContain("groups-notes-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-notes-count");
    expect(spec).toContain("groups-notes-count");
  });

  it("wires notes count chrome without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home).toContain("chats-notes-count");
    expect(home).toContain("noteScopeIds.length");
    expect(door).toContain("groups-notes-count");
    expect(door).toContain("noteScopeIds.length");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
