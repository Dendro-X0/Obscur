import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R672 remaster Chats thread note copy copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r672-remaster-chats-thread-note-copy-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r672-remaster-chats-thread-note-copy-copy.md");
    expect(design).toContain("chats-thread-note-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-thread-note-copy-copy");
  });

  it("wires chats-thread-note-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(door).toContain("chats-thread-note-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
