import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R88 remaster clear all stars locally", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r88-remaster-clear-all-stars-local-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r88-remaster-clear-all-stars-local.md");
    expect(design).toContain("clearAllStarredMessages");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-clear-stars");
    expect(spec).toContain("groups-clear-stars");
  });

  it("wires clear-stars without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/private-trust/message-stars.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(helper).toContain("clearAllStarredMessages");
    expect(home + threadActions).toContain("chats-clear-stars");
    expect(door).toContain("groups-clear-stars");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
