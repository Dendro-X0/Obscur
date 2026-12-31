import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("MP3g keys upload/claim contract", () => {
  it("design locks upload+claim · Olm Pass not claimed · MP3f live not invented", () => {
    const design = readText("specs/backend/matrix-mp3g-keys-upload-claim-design-2026-11.md");
    expect(design).toContain("keys/upload");
    expect(design).toContain("keys/claim");
    expect(design).toContain("olmClaimable");
    expect(design).toMatch(/Olm Pass/);
    expect(design).toContain("MP3f");
  });

  it("cs + ports owned under desktop-ui/matrix", () => {
    const client = readText("apps/desktop-ui/src/matrix/matrix-cs-client.ts");
    const ports = readText("apps/desktop-ui/src/matrix/crypto/vodozemac-matrix-crypto-ports.ts");
    const upload = readText("apps/desktop-ui/src/matrix/crypto/matrix-keys-upload.ts");
    expect(client).toContain("matrixUploadKeys");
    expect(client).toContain("matrixClaimKeys");
    expect(ports).toContain("buildKeysUploadPayload");
    expect(ports).toContain("markKeysPublished");
    expect(upload).toContain("buildMatrixKeysUploadPayload");
    expect(upload).toContain("pickClaimedCurve25519Otk");
    expect(ports).not.toContain("@/app/features");
  });
});
