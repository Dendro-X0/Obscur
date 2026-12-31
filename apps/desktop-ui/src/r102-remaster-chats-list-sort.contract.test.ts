import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R102 remaster chats conversation list sort", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r102-remaster-chats-list-sort-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r102-remaster-chats-list-sort.md");
    expect(design).toContain("chats-list-sort");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-list-sort");
  });

  it("wires chats list sort without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("chats-list-sort");
    expect(home).toContain("compareConversationListRows");
    expect(home).not.toContain("@/app/features");
  });
});
