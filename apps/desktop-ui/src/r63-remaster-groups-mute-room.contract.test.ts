import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R63 remaster Groups mute room", () => {
  it("pins design · Soft L3 / multiparty / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r63-remaster-groups-mute-room-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r63-remaster-groups-mute-room.md");
    expect(design).toContain("setGroupMuted");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-mute-toggle");
  });

  it("wires GroupsDoor mutes without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/groups/group-mutes.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(module).toContain("GROUP_MUTES_STORAGE_PREFIX");
    expect(module).toContain("listMutedGroups");
    expect(module).toContain("isGroupMuted");
    expect(module).toContain("setGroupMuted");
    expect(module).toContain("≠ Soft L3 invent");
    expect(door).toContain("groups-mute-toggle");
    expect(door).toContain("data-muted");
    expect(door).toContain("setGroupMuted");
    expect(door).not.toContain("@/app/features");
  });
});
