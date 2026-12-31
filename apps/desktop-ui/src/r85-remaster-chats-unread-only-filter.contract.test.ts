import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R85 remaster chats unread-only list filter", () => {
  it("pins design · Soft L3 / Continuity / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r85-remaster-chats-unread-only-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r85-remaster-chats-unread-only-filter.md");
    expect(design).toContain("chats-unread-only");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-unread-only");
  });

  it("wires unread-only without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("chats-unread-only");
    expect(home).toContain("showUnreadOnly");
    expect(home).not.toContain("@/app/features");
  });
});
