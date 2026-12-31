import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R239 remaster Continuity Pass readiness status copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r239-remaster-continuity-pass-readiness-status-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r239-remaster-continuity-pass-readiness-status-copy.md");
    expect(design).toContain("continuity-pass-readiness-status-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-pass-readiness-status-copy");
  });

  it("wires continuity-pass-readiness-status-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityPassReadinessPanel.tsx");
    expect(door).toContain("continuity-pass-readiness-status-copy");
    expect(door).toContain("copyMessagePlaintext(status)");
    expect(door).not.toContain("@/app/features");
  });
});
