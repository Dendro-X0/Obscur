import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R151 remaster quarantine media kind reset", () => {
  it("pins design · Soft L3 / Continuity / wire self-send invent not claimed", () => {
    const design = readText(
      "specs/backend/r151-remaster-quarantine-media-kind-reset-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r151-remaster-quarantine-media-kind-reset.md");
    expect(design).toContain("quarantine-media-kind-reset");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-media-kind-reset");
  });

  it("wires media kind reset without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("quarantine-media-kind-reset");
    expect(panel).toContain("setKindFilter(\"all\")");
    expect(panel).not.toContain("@/app/features");
  });
});
