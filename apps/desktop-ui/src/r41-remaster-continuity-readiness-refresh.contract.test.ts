import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R41 remaster Continuity Pass readiness refresh", () => {
  it("pins design · Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r41-remaster-continuity-readiness-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r41-remaster-continuity-readiness-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-pass-readiness-refresh");
  });

  it("wires Continuity readiness refresh without PWA dump", () => {
    const panel = readText("apps/desktop-ui/src/continuity/ContinuityPassReadinessPanel.tsx");
    expect(panel).toContain("continuity-pass-readiness-refresh");
    expect(panel).toContain("Continuity invent not claimed");
    expect(panel).toContain("readContinuityDualDeviceL2ArtifactFromWindow");
    expect(panel).not.toContain("@/app/features");
  });
});
