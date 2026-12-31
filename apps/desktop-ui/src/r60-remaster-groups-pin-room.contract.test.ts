import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R60 remaster Groups pin room", () => {
  it("pins design · Soft L3 / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r60-remaster-groups-pin-room-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r60-remaster-groups-pin-room.md");
    expect(design).toContain("setGroupPinned");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-pin-toggle");
  });

  it("wires GroupsDoor pins without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/groups/group-pins.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(module).toContain("GROUP_PINS_STORAGE_PREFIX");
    expect(module).toContain("listPinnedGroups");
    expect(module).toContain("isGroupPinned");
    expect(module).toContain("setGroupPinned");
    expect(module).toContain("≠ Soft L3 invent");
    expect(door).toContain("groups-pin-toggle");
    expect(door).toContain("data-pinned");
    expect(door).toContain("setGroupPinned");
    expect(door).not.toContain("@/app/features");
  });
});
