import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R145 remaster chats conversations count chrome", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r145-remaster-chats-conversations-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r145-remaster-chats-conversations-count-chrome.md");
    expect(design).toContain("chats-conversations-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-conversations-count");
  });

  it("wires conversations count without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("chats-conversations-count");
    expect(home).toContain("conversations.length");
    expect(home).not.toContain("@/app/features");
  });
});
