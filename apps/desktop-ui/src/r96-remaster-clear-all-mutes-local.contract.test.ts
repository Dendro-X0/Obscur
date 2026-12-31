import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R96 remaster clear all mutes locally", () => {
  it("pins design · Soft L3 / Continuity / push / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r96-remaster-clear-all-mutes-local-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r96-remaster-clear-all-mutes-local.md");
    expect(design).toContain("chats-clear-mutes");
    expect(design).toContain("groups-clear-mutes");
    expect(design).toContain("clearAllMutedConversations");
    expect(design).toContain("clearAllMutedGroups");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-clear-mutes");
    expect(spec).toContain("groups-clear-mutes");
  });

  it("wires clear mutes without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home).toContain("chats-clear-mutes");
    expect(home).toContain("clearAllMutedConversations");
    expect(door).toContain("groups-clear-mutes");
    expect(door).toContain("clearAllMutedGroups");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
