import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R135 remaster chats drafts count chrome", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud drafts invent not claimed", () => {
    const design = readText(
      "specs/backend/r135-remaster-chats-drafts-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r135-remaster-chats-drafts-count-chrome.md");
    expect(design).toContain("chats-drafts-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-drafts-count");
  });

  it("wires drafts count without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("chats-drafts-count");
    expect(home).toContain("draftScopeIds.length");
    expect(home).not.toContain("@/app/features");
  });
});
