import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R104 remaster composer draft badge on list rows", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r104-remaster-composer-draft-badge-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r104-remaster-composer-draft-badge.md");
    expect(design).toContain("data-has-draft");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("data-has-draft");
  });

  it("wires draft badge without MainShell dump", () => {
    const row = readText("apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(row).toContain("data-has-draft");
    expect(row).toContain("hasDraft");
    expect(home).toContain("hasDraft");
    expect(door).toContain("data-has-draft");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
