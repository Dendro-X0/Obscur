import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R84 remaster export starred plaintext", () => {
  it("pins design · Soft L3 / Continuity / peer share invent not claimed", () => {
    const design = readText(
      "specs/backend/r84-remaster-export-starred-plaintext-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r84-remaster-export-starred-plaintext.md");
    expect(design).toContain("chats-export-starred");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-export-starred");
  });

  it("wires export-starred without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home + threadActions).toContain("chats-export-starred");
    expect(home).toContain("onExportStarred");
    expect(door).toContain("groups-export-starred");
    expect(door).toContain("onExportStarred");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
