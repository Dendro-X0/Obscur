import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createLabContinuityPorts } from "./continuity/lab-continuity-ports";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6b Continuity device pairing", () => {
  it("pins R6b design + frontend spec", () => {
    const design = readText("specs/backend/r6b-continuity-device-pairing-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6b-continuity-device-pairing.md");
    expect(design).toContain("verify:r6b");
    expect(design).toContain("Continuity Pass not claimed");
    expect(design).toContain("≠ live sync");
    expect(design).not.toMatch(/Continuity Pass\s*\*\*claimed\*\*/);
    expect(spec).toContain("continuity-pair-create");
  });

  it("wires Pair device without PWA feature imports", () => {
    const ports = readText("apps/desktop-ui/src/continuity/ports.ts");
    const pairing = readText("apps/desktop-ui/src/continuity/continuity-pairing.ts");
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(ports).toContain("createPairingSession");
    expect(pairing).toContain("createContinuityPairingOffer");
    expect(door).toContain('data-testid="continuity-pair-create"');
    expect(door).not.toContain("@/app/features");
    expect(pairing).not.toMatch(/from ["']@\/app\/features/);
  });

  it("lab ports complete a pairing round-trip", () => {
    const a = createLabContinuityPorts({ labPublicKeyHexHint: "aa".repeat(32) });
    const b = createLabContinuityPorts({ labPublicKeyHexHint: "bb".repeat(32) });
    const offered = a.createPairingSession();
    expect(offered.ok).toBe(true);
    const accepted = b.acceptPairingSession({
      offerJson: offered.session!.offerJson,
      transferCode: offered.session!.transferCode,
    });
    expect(accepted.ok).toBe(true);
    expect(accepted.session?.phase).toBe("complete");
    expect(b.getActivePairingSession()?.sessionId).toBe(offered.session!.sessionId);
  });
});
