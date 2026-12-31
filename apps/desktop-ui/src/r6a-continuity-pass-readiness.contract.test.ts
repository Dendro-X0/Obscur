import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6a Continuity Pass readiness", () => {
  it("pins R6 band + R6a design", () => {
    const band = readText("specs/backend/r6-continuity-pass-band-charter-2026-11.md");
    const design = readText("specs/backend/r6a-continuity-pass-readiness-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6a-continuity-pass-readiness.md");
    expect(band).toContain("OPEN");
    expect(band).toContain("Continuity Pass v1");
    expect(band).toContain("Pairing path");
    expect(band).not.toMatch(/Continuity Pass\s*\*\*claimed\*\*/);
    expect(design).toContain("verify:r6a");
    expect(design).toContain("Landed");
    expect(design).toContain("Continuity Pass not claimed");
    expect(spec).toContain("continuity-pass-readiness");
  });

  it("wires readiness panel without PWA feature imports", () => {
    const readiness = readText("apps/desktop-ui/src/continuity/continuity-pass-readiness.ts");
    const panel = readText("apps/desktop-ui/src/continuity/ContinuityPassReadinessPanel.tsx");
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(readiness).toContain("evaluateContinuityPassReadiness");
    expect(readiness).toContain("passClaimable");
    expect(readiness).not.toMatch(/from ["']@\/app\/features/);
    expect(panel).toContain('data-testid="continuity-pass-readiness"');
    expect(door).toContain("ContinuityPassReadinessPanel");
    expect(door).not.toContain("@/app/features");
  });
});
