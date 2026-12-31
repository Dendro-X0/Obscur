import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MP3d encrypted CS wire", () => {
  it("pins design · CS send · soak · Olm Pass not claimed", () => {
    const design = readText("specs/backend/matrix-mp3d-encrypted-cs-live-design-2026-11.md");
    const client = readText("apps/desktop-ui/src/matrix/matrix-cs-client.ts");
    const ports = readText("apps/desktop-ui/src/matrix/matrix-ports.ts");
    const soak = readText("apps/desktop-ui/src/matrix/mp3d-encrypted-cs-soak.ts");

    expect(design).toContain("m.room.encrypted");
    expect(design).toContain("encryptedRoomCsL2Pass");
    expect(design).toContain("verify:mp3d");
    expect(design).not.toMatch(/Olm\/E2EE\s*\*\*Pass\*\*/);

    expect(client).toContain("matrixSendRoomEncrypted");
    expect(client).toContain("m.room.encrypted");
    expect(client).not.toMatch(/from\s+["']matrix-js-sdk["']/);

    expect(ports).toContain("matrixSendRoomEncrypted");
    expect(ports).not.toContain("MATRIX_ENCRYPTED_CS_SEND_DEFERRED");

    expect(soak).toContain("olmClaimable: false");
    expect(soak).toContain("encryptedRoomCsL2Pass");
  });
});
