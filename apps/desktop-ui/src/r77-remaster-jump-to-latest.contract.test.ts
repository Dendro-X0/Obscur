import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R77 remaster jump to latest", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText("specs/backend/r77-remaster-jump-to-latest-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r77-remaster-jump-to-latest.md");
    expect(design).toContain("chats-jump-latest");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-jump-latest");
  });

  it("wires jump controls without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home + threadActions).toContain("chats-jump-latest");
    expect(home).toContain("onJumpToLatest");
    expect(door).toContain("groups-jump-latest");
    expect(door).toContain("groups-thread-end");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
