import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

/**
 * MP1 — Matrix remaster face (cleartext HS) · ≠ Olm · ≠ live-HS Pass · no @/app/features.
 */
describe("MP1 Matrix remaster face", () => {
  it("owns thin CS client under desktop-ui/src/matrix without PWA features", () => {
    const client = readText("apps/desktop-ui/src/matrix/matrix-cs-client.ts");
    const ports = readText("apps/desktop-ui/src/matrix/matrix-ports.ts");
    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(client).toContain("MATRIX_CS_BUDGETS");
    expect(client).toContain("/_matrix/client/v3/");
    expect(client).not.toMatch(/from\s+["']@\/app\/features\//);
    expect(client).not.toMatch(/from\s+["']matrix-js-sdk["']/);
    expect(ports).toContain("createMatrixPorts");
    expect(door).toContain("matrix-session-door");
    expect(door).toContain("≠ Olm");
  });

  it("wires Settings Matrix section + protocol chip + lab/native carriers", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const lab = readText("apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts");
    const native = readText("apps/desktop-ui/src/private-trust/native-private-trust-ports.ts");
    expect(home).toContain('id: "matrix"');
    expect(home).toContain("matrix-face-chrome");
    expect(settings).toContain("settings-section-matrix");
    expect(lab).toContain('carrier === "matrix"');
    expect(native).toContain('carrier === "matrix"');
    expect(lab).not.toContain("@/app/features");
    expect(native).not.toContain("@/app/features");
  });

  it("pins design non-claims · remaster face ≠ Olm / live-HS Pass", () => {
    const design = readText("specs/backend/matrix-promote-remaster-face-design-2026-11.md");
    const honesty = readText("apps/desktop-ui/src/remaster-honesty-copy.ts");
    expect(design).toContain("Matrix remaster face Landed (L1)");
    expect(design).toContain("≠ Olm");
    expect(honesty).toContain("Matrix Olm/E2EE");
    expect(honesty).toContain("Matrix live-HS Pass");
    expect(honesty).not.toContain('"Matrix promote"');
  });
});
