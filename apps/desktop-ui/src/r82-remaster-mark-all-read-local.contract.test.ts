import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R82 remaster mark all read locally", () => {
  it("pins design · Soft L3 / Continuity / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r82-remaster-mark-all-read-local-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r82-remaster-mark-all-read-local.md");
    expect(design).toContain("clearAllUnreadConversations");
    expect(design).toContain("clearAllUnreadGroups");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-mark-all-read");
    expect(spec).toContain("groups-mark-all-read");
  });

  it("wires mark-all-read without MainShell dump", () => {
    const chats = readText("apps/desktop-ui/src/private-trust/conversation-unread.ts");
    const groups = readText("apps/desktop-ui/src/groups/group-unread.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(chats).toContain("clearAllUnreadConversations");
    expect(groups).toContain("clearAllUnreadGroups");
    expect(home).toContain("chats-mark-all-read");
    expect(door).toContain("groups-mark-all-read");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
