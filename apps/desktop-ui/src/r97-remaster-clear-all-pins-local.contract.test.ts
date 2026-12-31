import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R97 remaster clear all pins locally", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r97-remaster-clear-all-pins-local-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r97-remaster-clear-all-pins-local.md");
    expect(design).toContain("chats-clear-pins");
    expect(design).toContain("groups-clear-pins");
    expect(design).toContain("clearAllPinnedConversations");
    expect(design).toContain("clearAllPinnedGroups");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-clear-pins");
    expect(spec).toContain("groups-clear-pins");
  });

  it("wires clear pins without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home).toContain("chats-clear-pins");
    expect(home).toContain("clearAllPinnedConversations");
    expect(door).toContain("groups-clear-pins");
    expect(door).toContain("clearAllPinnedGroups");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
