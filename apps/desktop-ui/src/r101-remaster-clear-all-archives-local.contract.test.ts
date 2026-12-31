import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R101 remaster clear all archives locally", () => {
  it("pins design · Soft L3 / Continuity / multiparty / peer remote archive invent not claimed", () => {
    const design = readText(
      "specs/backend/r101-remaster-clear-all-archives-local-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r101-remaster-clear-all-archives-local.md");
    expect(design).toContain("chats-clear-archives");
    expect(design).toContain("groups-clear-archives");
    expect(design).toContain("clearAllArchivedConversations");
    expect(design).toContain("clearAllArchivedGroups");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-clear-archives");
    expect(spec).toContain("groups-clear-archives");
  });

  it("wires clear archives without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home).toContain("chats-clear-archives");
    expect(home).toContain("clearAllArchivedConversations");
    expect(door).toContain("groups-clear-archives");
    expect(door).toContain("clearAllArchivedGroups");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
