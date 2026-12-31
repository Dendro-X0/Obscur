import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R91 remaster chats pinned-only list filter", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r91-remaster-chats-pinned-only-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r91-remaster-chats-pinned-only-filter.md");
    expect(design).toContain("chats-pinned-only");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-pinned-only");
  });

  it("wires pinned-only without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("chats-pinned-only");
    expect(home).toContain("showPinnedOnly");
    expect(home).not.toContain("@/app/features");
  });
});
