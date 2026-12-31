import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MP3b encrypted-room honesty", () => {
  it("pins ACK + MP3b design · Olm Pass not claimed", () => {
    const charter = readText("specs/backend/matrix-mp3-olm-class-charter-2026-11.md");
    const design = readText("specs/backend/matrix-mp3b-encrypted-room-honesty-design-2026-11.md");
    expect(charter).toContain("ACK locked");
    expect(charter).toContain("vodozemac");
    expect(charter).toContain("apps/desktop-ui/src/matrix/crypto");
    expect(charter).not.toMatch(/Olm\/E2EE\s*\*\*Pass\*\*/);
    expect(design).toContain("refuse");
    expect(design).toContain("unavailable");
    expect(design).toContain("verify:mp3b");
  });

  it("owns crypto leaf without PWA features or matrix-js-sdk", () => {
    const ports = readText("apps/desktop-ui/src/matrix/crypto/matrix-crypto-ports.ts");
    const matrixPorts = readText("apps/desktop-ui/src/matrix/matrix-ports.ts");
    expect(ports).toContain("createMockMatrixCryptoPorts");
    expect(ports).toContain("MATRIX_ENCRYPTED_REFUSE_CLEARTEXT");
    expect(ports).toContain("MATRIX_ENCRYPTED_UNAVAILABLE_BODY");
    expect(ports).not.toMatch(/from\s+["']@\/app\/features/);
    expect(ports).not.toMatch(/from\s+["']matrix-js-sdk["']/);
    expect(ports).not.toMatch(/from\s+["'][^"']*vodozemac[^"']*["']/);
    expect(matrixPorts).toContain("crypto?");
    expect(matrixPorts).toContain("MATRIX_ENCRYPTED_REFUSE_CLEARTEXT");
  });
});
