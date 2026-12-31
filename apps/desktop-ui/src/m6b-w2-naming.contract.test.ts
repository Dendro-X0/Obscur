import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);
const readJson = (relativePath: string): Record<string, unknown> => (
  JSON.parse(readText(relativePath)) as Record<string, unknown>
);

describe("M6b W2 naming strangler · Pass · ≠ silent mass rename", () => {
  it("preferred @obscur names on W2 six · @dweb aliases exist", () => {
    expect(readJson("packages/dweb-auth/package.json").name).toBe("@obscur/auth");
    expect(readJson("packages/dweb-crypto/package.json").name).toBe("@obscur/crypto");
    expect(readJson("packages/dweb-storage/package.json").name).toBe("@obscur/storage");
    expect(readJson("packages/dweb-storage-contracts/package.json").name).toBe(
      "@obscur/storage-contracts",
    );
    expect(readJson("packages/dweb-coordination-contracts/package.json").name).toBe(
      "@obscur/coordination-contracts",
    );
    expect(readJson("packages/dweb-transport-coordination/package.json").name).toBe(
      "@obscur/transport-coordination",
    );

    expect(readJson("packages/dweb-auth-alias/package.json").name).toBe("@dweb/auth");
    expect(readJson("packages/dweb-crypto-alias/package.json").name).toBe("@dweb/crypto");
    expect(readJson("packages/dweb-storage-alias/package.json").name).toBe("@dweb/storage");
    expect(readJson("packages/dweb-storage-contracts-alias/package.json").name).toBe(
      "@dweb/storage-contracts",
    );
    expect(readJson("packages/dweb-coordination-contracts-alias/package.json").name).toBe(
      "@dweb/coordination-contracts",
    );
    expect(readJson("packages/dweb-transport-coordination-alias/package.json").name).toBe(
      "@dweb/transport-coordination",
    );
  });

  it("W2 packages depend on preferred @obscur peers where applicable", () => {
    expect(readText("packages/dweb-auth/package.json")).toContain("\"@obscur/crypto\"");
    expect(readText("packages/dweb-storage/package.json")).toContain(
      "\"@obscur/storage-contracts\"",
    );
    expect(readText("packages/dweb-transport-coordination/package.json")).toContain(
      "\"@obscur/coordination-contracts\"",
    );
    expect(readText("packages/obscur-auth-engine/package.json")).toContain("\"@obscur/auth\"");
    expect(readText("packages/dweb-nostr/package.json")).toContain("\"@obscur/crypto\"");
  });

  it("naming Pass W2 · checkpoint · verify wired · Cut13 refuse", () => {
    const naming = readText("docs/program/adapter-kit/naming.md");
    expect(naming).toMatch(/\*\*Pass\*\*/);
    expect(naming).toContain("@obscur/auth");
    expect(naming).toContain("W2");
    expect(naming).toContain("dweb-auth-alias");
    expect(naming).toContain("Implement M6b W3");
    expect(naming).toMatch(/Cut 13|Cut13/);

    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-m6b-w2-naming.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    expect(readText(checkpoint)).toMatch(/\*\*Pass\*\*/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:m6b-w2-naming\"");
    expect(uiPkg).toContain("m6b-w2-naming.contract.test.ts");
  });
});
