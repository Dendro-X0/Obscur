import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R137 remaster chats list filter clear", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r137-remaster-chats-list-filter-clear-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r137-remaster-chats-list-filter-clear.md");
    expect(design).toContain("conversation-filter-clear");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("conversation-filter-clear");
  });

  it("wires list filter clear without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("conversation-filter-clear");
    expect(home).toContain("setListFilter(\"\")");
    expect(home).not.toContain("@/app/features");
  });
});
