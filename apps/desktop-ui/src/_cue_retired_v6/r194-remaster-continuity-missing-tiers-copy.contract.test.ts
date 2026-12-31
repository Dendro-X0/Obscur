import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R194 remaster Continuity missing tiers copy", () => {
  it("pins design · Soft L3 / live multi-device sync invent not claimed", () => {
    const design = readText(
      "specs/backend/r194-remaster-continuity-missing-tiers-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r194-remaster-continuity-missing-tiers-copy.md");
    expect(design).toContain("continuity-missing-tiers-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-missing-tiers-copy");
  });

  it("wires Continuity missing tiers copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-missing-tiers-copy");
    expect(door).toContain("inventory.missingRequiredTiers");
    expect(door).toContain("copyMessagePlaintext(");
    expect(door).not.toContain("@/app/features");
  });
});
