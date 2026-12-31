import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R68 remaster Groups mark unread locally", () => {
  it("pins design · Soft L3 / multiparty / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r68-remaster-groups-mark-unread-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r68-remaster-groups-mark-unread.md");
    expect(design).toContain("setGroupUnread");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-unread-toggle");
  });

  it("wires GroupsDoor unread without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/groups/group-unread.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(module).toContain("GROUP_UNREAD_STORAGE_PREFIX");
    expect(module).toContain("listUnreadGroups");
    expect(module).toContain("isGroupUnread");
    expect(module).toContain("setGroupUnread");
    expect(module).toContain("≠ Soft L3 invent");
    expect(door).toContain("groups-unread-toggle");
    expect(door).toContain("data-unread");
    expect(door).toContain("setGroupUnread");
    expect(door).not.toContain("@/app/features");
  });
});
