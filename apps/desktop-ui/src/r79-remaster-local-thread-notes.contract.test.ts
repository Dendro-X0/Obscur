import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R79 remaster local thread notes", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r79-remaster-local-thread-notes-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r79-remaster-local-thread-notes.md");
    expect(design).toContain("writeThreadNote");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-thread-note");
    expect(spec).toContain("groups-thread-note-save");
  });

  it("wires notes without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/private-trust/thread-notes.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(helper).toContain("THREAD_NOTES_STORAGE_PREFIX");
    expect(helper).toContain("≠ Soft L3 invent");
    expect(home).toContain("chats-thread-note");
    expect(home).toContain("chats-thread-note-save");
    expect(door).toContain("groups-thread-note");
    expect(door).toContain("groups-thread-note-save");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
