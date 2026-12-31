import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("A4 files/trust lab chrome · BATCH A · ≠ productionDhtPass invent", () => {
  it("design + frontend spec", () => {
    const design = "specs/backend/a4-files-trust-lab-chrome-design-2026-12.md";
    const spec = "docs/frontend-spec-a4-files-trust-lab-chrome.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toMatch(/BATCH A/);
    expect(readText(design)).toContain("storage-fetch-cas-lab");
    expect(readText(spec)).toContain("trust-last-invite-lab");
    expect(readText(spec)).toContain("data-lab-soak-panel");
  });

  it("marks Files fetch-by-hash + Trust last-invite as lab soak", () => {
    const storage = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(storage).toContain('data-testid="storage-fetch-cas-lab"');
    expect(storage).toContain('data-testid="storage-fetch-cas-hash"');
    expect(storage).toContain('data-testid="storage-fetch-cas"');
    expect(storage).toContain('data-testid="storage-attach"');
    expect(storage).toMatch(
      /data-testid="storage-fetch-cas-lab"[\s\S]*data-lab-soak-panel="true"/,
    );
    expect(storage).not.toMatch(/from ["']@\/app\/features/);

    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trust).toContain('data-testid="trust-last-invite-lab"');
    expect(trust).toContain('data-testid="trust-last-invite-plaintext"');
    expect(trust).toMatch(
      /data-testid="trust-last-invite-lab"[\s\S]*data-lab-soak-panel="true"/,
    );
  });

  it("U4 CSS rule retained · FileTransfer honesty already marked", () => {
    expect(readText("apps/desktop-ui/src/styles.css")).toContain(
      '[data-demo-face="true"] [data-lab-soak-panel="true"]',
    );
    expect(readText("apps/desktop-ui/src/private-trust/FileTransferHonestyPanel.tsx")).toContain(
      'data-lab-soak-panel="true"',
    );
  });

  it("verify wired", () => {
    expect(readText("package.json")).toContain("\"verify:a4-files-trust-lab-chrome\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "a4-files-trust-lab-chrome.contract.test.ts",
    );
  });
});
