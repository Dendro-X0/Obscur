import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R69 remaster Groups archive / hide room", () => {
  it("pins design · Soft L3 / multiparty / peer archive invent not claimed", () => {
    const design = readText(
      "specs/backend/r69-remaster-groups-archive-room-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r69-remaster-groups-archive-room.md");
    expect(design).toContain("setGroupArchived");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-archive-toggle");
    expect(spec).toContain("groups-show-archived");
  });

  it("wires GroupsDoor archives without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/groups/group-archives.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(module).toContain("GROUP_ARCHIVES_STORAGE_PREFIX");
    expect(module).toContain("listArchivedGroups");
    expect(module).toContain("isGroupArchived");
    expect(module).toContain("setGroupArchived");
    expect(module).toContain("≠ Soft L3 invent");
    expect(door).toContain("groups-archive-toggle");
    expect(door).toContain("groups-show-archived");
    expect(door).toContain("data-archived");
    expect(door).not.toContain("@/app/features");
  });
});
