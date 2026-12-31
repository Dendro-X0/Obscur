import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MP2 Matrix live-HS honesty", () => {
  it("pins soak design · Olm not claimable", () => {
    const design = readText("specs/backend/mp2-matrix-live-hs-soak-design-2026-11.md");
    expect(design).toContain("OBSCUR_MATRIX_HS_URL");
    expect(design).toContain("liveHsClaimable");
    expect(design).toContain("Blocked");
    expect(design).not.toMatch(/Olm\/E2EE\s*\*\*Pass\*\*/);
  });

  it("keeps olmClaimable false in harness", () => {
    const soak = readText("apps/desktop-ui/src/matrix/mp2-live-hs-soak.ts");
    expect(soak).toContain("olmClaimable: false");
    expect(soak).toContain("liveHsClaimable");
    expect(soak).not.toMatch(/from\s+["']@\/app\/features/);
    expect(soak).not.toMatch(/from\s+["']matrix-js-sdk["']/);
  });
});
