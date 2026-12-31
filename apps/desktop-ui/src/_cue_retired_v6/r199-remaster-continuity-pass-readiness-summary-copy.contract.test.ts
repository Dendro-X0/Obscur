import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R199 remaster Continuity Pass readiness summary copy", () => {
  it("pins design · Soft L3 / live multi-device sync invent not claimed", () => {
    const design = readText(
      "specs/backend/r199-remaster-continuity-pass-readiness-summary-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r199-remaster-continuity-pass-readiness-summary-copy.md");
    expect(design).toContain("continuity-pass-readiness-summary-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-pass-readiness-summary-copy");
  });

  it("wires Continuity Pass readiness summary copy without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/continuity/ContinuityPassReadinessPanel.tsx");
    expect(panel).toContain("continuity-pass-readiness-summary-copy");
    expect(panel).toContain("copyMessagePlaintext(");
    expect(panel).toContain("readiness.metCount");
    expect(panel).not.toContain("@/app/features");
  });
});
