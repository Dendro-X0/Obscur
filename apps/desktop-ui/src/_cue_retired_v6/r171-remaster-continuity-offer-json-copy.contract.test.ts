import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R171 remaster Continuity offer JSON copy", () => {
  it("pins design · Soft L3 / live multi-device sync invent not claimed", () => {
    const design = readText(
      "specs/backend/r171-remaster-continuity-offer-json-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r171-remaster-continuity-offer-json-copy.md");
    expect(design).toContain("continuity-m4-offer-json-copy");
    expect(design).toContain("continuity-pair-json-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-m4-offer-json-copy");
    expect(spec).toContain("continuity-pair-json-copy");
  });

  it("wires Continuity offer JSON copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-m4-offer-json-copy");
    expect(door).toContain("copyMessagePlaintext(lastOfferJson)");
    expect(door).toContain("continuity-pair-json-copy");
    expect(door).toContain("copyMessagePlaintext(lastPairOfferJson)");
    expect(door).not.toContain("@/app/features");
  });
});
