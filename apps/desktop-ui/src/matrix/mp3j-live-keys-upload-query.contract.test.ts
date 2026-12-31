import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("MP3j live keys upload/query contract", () => {
  it("design locks token-only upload+query · no dual_login · Olm Pass not claimed", () => {
    const design = readText("specs/backend/matrix-mp3j-live-keys-upload-query-design-2026-11.md");
    expect(design).toContain("keys/upload");
    expect(design).toContain("keys/query");
    expect(design).toContain("token-only");
    expect(design).toContain("olmClaimable");
    expect(design).toMatch(/Olm Pass/);
    expect(design).toContain("dual_login");
  });

  it("soak owned under desktop-ui/matrix · no features dump", () => {
    const soak = readText("apps/desktop-ui/src/matrix/mp3j-live-keys-upload-query-soak.ts");
    expect(soak).toContain("runMp3jLiveKeysUploadQuerySoak");
    expect(soak).toContain("matrixUploadKeys");
    expect(soak).toContain("matrixQueryKeys");
    expect(soak).toContain("olmClaimable: false");
    expect(soak).not.toContain("@/app/features");
    expect(soak).not.toContain("OBSCUR_MATRIX_PASSWORD");
  });
});
