import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MP3e Olm multi-device contract", () => {
  it("pins design · ports · verify script · no matrix-js-sdk · Olm Pass not claimed", () => {
    const design = readText("specs/backend/matrix-mp3e-olm-multi-device-design-2026-11.md");
    const pkg = readText("apps/desktop-ui/package.json");
    const ports = readText("apps/desktop-ui/src/matrix/crypto/vodozemac-matrix-crypto-ports.ts");

    expect(design).toContain("shareRoomKeyViaOlm");
    expect(design).toContain("acceptRoomKeyViaOlm");
    expect(design).toContain("verify:mp3e");
    expect(design).toContain("olmClaimable false");

    expect(pkg).toContain("\"verify:mp3e\"");
    expect(pkg).not.toContain("matrix-js-sdk");

    expect(ports).toContain("shareRoomKeyViaOlm");
    expect(ports).toContain("acceptRoomKeyViaOlm");
    expect(ports).toContain("exportDeviceKeyBundle");
    expect(ports).toContain("m.room_key.megolm");
    expect(ports).not.toMatch(/from\s+["']@\/app\/features/);
    expect(ports).not.toMatch(/from\s+["']matrix-js-sdk["']/);
  });
});
