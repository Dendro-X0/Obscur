import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("M6b Platform naming · Pass (W1+W2+W3) · Landed L1 retained", () => {
  it("naming.md law · W1+W2+W3 Pass · Cut13 refuse", () => {
    const naming = readText("docs/program/adapter-kit/naming.md");
    expect(naming).toMatch(/\*\*Pass\*\*/);
    expect(naming).toMatch(/Landed \(L1/);
    expect(naming).toContain("Obscur-Nostr");
    expect(naming).toContain("@obscur/protocol-nostr");
    expect(naming).toContain("@obscur/nostr");
    expect(naming).toContain("@obscur/auth");
    expect(naming).toContain("@obscur/crypto");
    expect(naming).toContain("@obscur/core");
    expect(naming).toContain("@dweb/");
    expect(naming).toContain("W0");
    expect(naming).toContain("W1");
    expect(naming).toContain("W2");
    expect(naming).toContain("W3");
    expect(naming).toContain("Implement M6b W3");
    expect(naming).toMatch(/Cut 13|Cut13/);
    expect(naming).toContain("silent");
    expect(naming).toContain("libobscur");

    const readme = readText("docs/program/adapter-kit/README.md");
    expect(readme).toContain("naming.md");
    expect(readme).toMatch(/M6b/);
  });

  it("legacy dirs + W1/W2/W3 aliases exist", () => {
    for (const dir of [
      "packages/dweb-nostr",
      "packages/dweb-auth",
      "packages/dweb-crypto",
      "packages/dweb-storage",
      "packages/dweb-core",
      "packages/dweb-crdt",
      "packages/db",
      "packages/ui-kit",
      "packages/dweb-nostr-alias",
      "packages/dweb-auth-alias",
      "packages/dweb-crypto-alias",
      "packages/dweb-storage-alias",
      "packages/dweb-storage-contracts-alias",
      "packages/dweb-coordination-contracts-alias",
      "packages/dweb-transport-coordination-alias",
      "packages/dweb-core-alias",
      "packages/dweb-crdt-alias",
      "packages/db-alias",
      "packages/ui-kit-alias",
      "packages/dweb-transport-team-relay-alias",
      "packages/dweb-client-gateway-alias",
      "packages/obscur-protocol-nostr",
      "packages/libobscur",
    ]) {
      expect(existsSync(join(REPO_ROOT, dir))).toBe(true);
    }
  });

  it("design M6b Pass · verify wired", () => {
    const design = readText("specs/backend/m6-platform-sdk-design-2026-11.md");
    expect(design).toMatch(/M6b Pass/);
    expect(design).toContain("naming.md");
    expect(design).toContain("verify:m6b-platform-naming");
    expect(design).toContain("verify:m6b-w3-naming");

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:m6b-platform-naming\"");
    expect(rootPkg).toContain("\"verify:m6b-w3-naming\"");
    expect(uiPkg).toContain("m6b-platform-naming.contract.test.ts");
  });
});
