import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R168 remaster Continuity code copy", () => {
  it("pins design · Soft L3 / live multi-device sync invent not claimed", () => {
    const design = readText(
      "specs/backend/r168-remaster-continuity-code-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r168-remaster-continuity-code-copy.md");
    expect(design).toContain("continuity-m4-code-copy");
    expect(design).toContain("continuity-pair-code-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-m4-code-copy");
    expect(spec).toContain("continuity-pair-code-copy");
  });

  it("wires Continuity code copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-m4-code-copy");
    expect(door).toContain("copyMessagePlaintext(lastOfferCode)");
    expect(door).toContain("continuity-pair-code-copy");
    expect(door).toContain("copyMessagePlaintext(lastPairCode)");
    expect(door).not.toContain("@/app/features");
  });
});
