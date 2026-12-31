import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R196 remaster chats thread list count chrome", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r196-remaster-chats-thread-list-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r196-remaster-chats-thread-list-count-chrome.md");
    expect(design).toContain("chats-thread-list-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-thread-list-count");
  });

  it("wires chats thread list count without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("chats-thread-list-count");
    expect(home).toContain("visibleThread.length");
    expect(home).not.toContain("@/app/features");
  });
});
