import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R105 remaster clear all thread notes locally", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud notes invent not claimed", () => {
    const design = readText(
      "specs/backend/r105-remaster-clear-all-thread-notes-local-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r105-remaster-clear-all-thread-notes-local.md");
    expect(design).toContain("chats-clear-notes");
    expect(design).toContain("groups-clear-notes");
    expect(design).toContain("clearAllThreadNotes");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-clear-notes");
    expect(spec).toContain("groups-clear-notes");
  });

  it("wires clear notes without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home).toContain("chats-clear-notes");
    expect(home).toContain("clearAllThreadNotes");
    expect(door).toContain("groups-clear-notes");
    expect(door).toContain("clearAllThreadNotes");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
