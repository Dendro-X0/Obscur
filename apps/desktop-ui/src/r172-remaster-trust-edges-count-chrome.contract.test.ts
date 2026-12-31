import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R172 remaster Trust edges count chrome", () => {
  it("pins design · Soft L3 / Continuity / invent contacts from messages not claimed", () => {
    const design = readText(
      "specs/backend/r172-remaster-trust-edges-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r172-remaster-trust-edges-count-chrome.md");
    expect(design).toContain("trust-edges-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-edges-count");
  });

  it("wires Trust edges count chrome without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("trust-edges-count");
    expect(door).toContain("sections.pending.length");
    expect(door).toContain("sections.trusted.length");
    expect(door).not.toContain("@/app/features");
  });
});
