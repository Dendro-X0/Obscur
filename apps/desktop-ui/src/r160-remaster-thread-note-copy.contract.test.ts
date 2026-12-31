import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R160 remaster thread note copy", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud notes invent not claimed", () => {
    const design = readText(
      "specs/backend/r160-remaster-thread-note-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r160-remaster-thread-note-copy.md");
    expect(design).toContain("chats-thread-note-copy");
    expect(design).toContain("groups-thread-note-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-thread-note-copy");
    expect(spec).toContain("groups-thread-note-copy");
  });

  it("wires note copy without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home).toContain("chats-thread-note-copy");
    expect(home).toContain("copyMessagePlaintext(threadNoteDraft)");
    expect(door).toContain("groups-thread-note-copy");
    expect(door).toContain("copyMessagePlaintext(threadNoteDraft)");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
