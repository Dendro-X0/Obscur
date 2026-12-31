import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R108 remaster thread notes badge on list rows", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud notes invent not claimed", () => {
    const design = readText(
      "specs/backend/r108-remaster-thread-notes-badge-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r108-remaster-thread-notes-badge.md");
    expect(design).toContain("data-has-note");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("data-has-note");
  });

  it("wires note badge without MainShell dump", () => {
    const row = readText("apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(row).toContain("data-has-note");
    expect(row).toContain("hasNote");
    expect(home).toContain("hasNote");
    expect(door).toContain("data-has-note");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
