import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R148 remaster Groups stars count chrome", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud stars invent not claimed", () => {
    const design = readText(
      "specs/backend/r148-remaster-groups-stars-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r148-remaster-groups-stars-count-chrome.md");
    expect(design).toContain("groups-stars-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-stars-count");
  });

  it("wires stars count without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-stars-count");
    expect(door).toContain("starredIds.length");
    expect(door).not.toContain("@/app/features");
  });
});
