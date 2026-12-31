import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R98 remaster chats hide-muted list filter", () => {
  it("pins design · Soft L3 / Continuity / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r98-remaster-chats-hide-muted-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r98-remaster-chats-hide-muted-filter.md");
    expect(design).toContain("chats-hide-muted");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-hide-muted");
  });

  it("wires hide-muted without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("chats-hide-muted");
    expect(home).toContain("hideMuted");
    expect(home).not.toContain("@/app/features");
  });
});
