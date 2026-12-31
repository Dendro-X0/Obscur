import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runFilesFetchByHashLabSoak } from "./private-trust/remaster-cas-fetch-by-hash";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4d Files Fetch-by-hash contract", () => {
  it("design locks Fetch-by-hash · productionDhtPass false", () => {
    const design = readText("specs/backend/g4d-files-fetch-by-hash-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4d-files-fetch-by-hash.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4d");
    expect(design).toContain("productionDhtPass false");
    expect(design).toContain("fetchRemasterCasBlobByContentHash");
    expect(design).not.toMatch(/productionDhtPass\s*\*\*Pass\*\*/);
    expect(spec).toContain("storage-fetch-cas");
    expect(recovery).toContain("G4d");
  });

  it("StorageDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    const helper = readText("apps/desktop-ui/src/private-trust/remaster-cas-fetch-by-hash.ts");
    expect(helper).toContain("fetchRemasterCasBlobByContentHash");
    expect(helper).toContain("productionDhtPass: false");
    expect(door).toContain("fetchRemasterCasBlobByContentHash");
    expect(door).toContain('data-testid="storage-fetch-cas"');
    expect(door).toContain('data-testid="storage-fetch-cas-hash"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips productionDhtPass", async () => {
    const result = await runFilesFetchByHashLabSoak();
    expect(result.ok).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
  });
});
