import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R133 remaster clear all chats composer drafts locally", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud drafts invent not claimed", () => {
    const design = readText(
      "specs/backend/r133-remaster-clear-all-chats-drafts-local-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r133-remaster-clear-all-chats-drafts-local.md");
    expect(design).toContain("chats-clear-drafts");
    expect(design).toContain("clearAllComposerDrafts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-clear-drafts");
  });

  it("wires clear drafts without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const helper = readText("apps/desktop-ui/src/private-trust/composer-drafts.ts");
    expect(home).toContain("chats-clear-drafts");
    expect(home).toContain("clearAllComposerDrafts");
    expect(helper).toContain("clearAllComposerDrafts");
    expect(home).not.toContain("@/app/features");
  });
});
