import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("C1 Continuity peer/pairing honesty · BATCH C · ≠ Continuity Pass invent", () => {
  it("design + frontend spec", () => {
    const design = "specs/backend/c1-continuity-peer-pairing-honesty-design-2026-12.md";
    const spec = "docs/frontend-spec-c1-continuity-peer-pairing-honesty.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toMatch(/BATCH C/);
    expect(readText(design)).toContain("continuity-pairing-lab");
    expect(readText(design)).toContain("continuity-peer-grant-lab");
    expect(readText(spec)).toContain("data-lab-soak-panel");
    expect(readText(design)).toMatch(/M4b L4/);
    expect(readText(design)).toMatch(/Cut16/);
  });

  it("marks pairing + peer-grant lab wraps · product honesty stays", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain('data-testid="continuity-pairing-lab"');
    expect(door).toContain('data-testid="continuity-peer-grant-lab"');
    expect(door).toContain('data-testid="continuity-pair-product-honesty"');
    expect(door).toContain('data-testid="continuity-peer-grant-product-honesty"');
    expect(door).toMatch(
      /data-testid="continuity-pairing-lab"[\s\S]*data-lab-soak-panel="true"/,
    );
    expect(door).toMatch(
      /data-testid="continuity-peer-grant-lab"[\s\S]*data-lab-soak-panel="true"/,
    );
    expect(door).toContain("describeContinuityPeerPairingHonesty");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("honesty helper + CSS hide rule retained", () => {
    const helper = readText(
      "apps/desktop-ui/src/continuity/continuity-peer-pairing-honesty.ts",
    );
    expect(helper).toContain("describeContinuityPeerPairingHonesty");
    expect(helper).toContain("≠ Continuity Pass");
    expect(readText("apps/desktop-ui/src/styles.css")).toContain(
      '[data-demo-face="true"] [data-lab-soak-panel="true"]',
    );
  });

  it("verify wired", () => {
    expect(readText("package.json")).toContain(
      "\"verify:c1-continuity-peer-pairing-honesty\"",
    );
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "c1-continuity-peer-pairing-honesty.contract.test.ts",
    );
  });
});
