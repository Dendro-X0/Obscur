import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MP3c vodozemac ports", () => {
  it("pins design · dep · factory · no matrix-js-sdk · Olm Pass not claimed", () => {
    const design = readText("specs/backend/matrix-mp3c-vodozemac-ports-design-2026-11.md");
    const pkg = readText("apps/desktop-ui/package.json");
    const ports = readText("apps/desktop-ui/src/matrix/crypto/vodozemac-matrix-crypto-ports.ts");
    const engine = readText("apps/desktop-ui/src/matrix/crypto/vodozemac-engine.ts");

    expect(design).toContain("@kinsh/vodozemac-wasm");
    expect(design).toContain("verify:mp3c");
    expect(design).not.toMatch(/Olm\/E2EE\s*\*\*Pass\*\*/);

    expect(pkg).toContain("\"@kinsh/vodozemac-wasm\"");
    expect(pkg).not.toContain("matrix-js-sdk");

    expect(ports).toContain("createVodozemacMatrixCryptoPorts");
    expect(ports).toContain("kind: \"wire\"");
    expect(ports).not.toMatch(/from\s+["']@\/app\/features/);
    expect(ports).not.toMatch(/from\s+["']matrix-js-sdk["']/);

    expect(engine).toContain("@kinsh/vodozemac-wasm");
  });
});
