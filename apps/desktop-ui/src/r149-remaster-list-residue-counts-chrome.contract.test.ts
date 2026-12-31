import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R149 remaster list residue counts chrome", () => {
  it("pins design · Soft L3 / Continuity / multiparty / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r149-remaster-list-residue-counts-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r149-remaster-list-residue-counts-chrome.md");
    expect(design).toContain("chats-unread-count");
    expect(design).toContain("groups-archived-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-muted-count");
    expect(spec).toContain("groups-pinned-count");
  });

  it("wires residue counts without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home).toContain("chats-unread-count");
    expect(home).toContain("chats-muted-count");
    expect(home).toContain("chats-pinned-count");
    expect(home).toContain("chats-archived-count");
    expect(door).toContain("groups-unread-count");
    expect(door).toContain("groups-muted-count");
    expect(door).toContain("groups-pinned-count");
    expect(door).toContain("groups-archived-count");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
