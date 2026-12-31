import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R129 remaster chats notes-only list filter", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud notes invent not claimed", () => {
    const design = readText(
      "specs/backend/r129-remaster-chats-notes-only-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r129-remaster-chats-notes-only-filter.md");
    expect(design).toContain("chats-notes-only");
    expect(design).toContain("noteScopeIds");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-notes-only");
  });

  it("wires notes-only without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("chats-notes-only");
    expect(home).toContain("showNotesOnly");
    expect(home).toContain("noteScopeIds");
    expect(home).not.toContain("@/app/features");
  });
});
