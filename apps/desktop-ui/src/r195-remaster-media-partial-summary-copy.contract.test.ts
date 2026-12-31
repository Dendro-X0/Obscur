import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R195 remaster media Partial summary copy", () => {
  it("pins design · Soft L3 / video usable / conference / stranger hitch invent not claimed", () => {
    const design = readText(
      "specs/backend/r195-remaster-media-partial-summary-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r195-remaster-media-partial-summary-copy.md");
    expect(design).toContain("media-partial-summary-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("media-partial-summary-copy");
  });

  it("wires media Partial summary copy without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/voice/MediaPartialHonestyPanel.tsx");
    expect(panel).toContain("media-partial-summary-copy");
    expect(panel).toContain("readiness.honesty");
    expect(panel).toContain("copyMessagePlaintext(");
    expect(panel).not.toContain("@/app/features");
  });
});
