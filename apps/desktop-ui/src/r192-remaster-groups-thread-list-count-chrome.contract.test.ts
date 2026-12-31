import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R192 remaster Groups thread list count chrome", () => {
  it("pins design · Soft L3 / Continuity / multiparty sync Pass invent not claimed", () => {
    const design = readText(
      "specs/backend/r192-remaster-groups-thread-list-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r192-remaster-groups-thread-list-count-chrome.md");
    expect(design).toContain("groups-thread-list-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-thread-list-count");
  });

  it("wires Groups thread list count without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-thread-list-count");
    expect(door).toContain("visibleMessages.length");
    expect(door).not.toContain("@/app/features");
  });
});
