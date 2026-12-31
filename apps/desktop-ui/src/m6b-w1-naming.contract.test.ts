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

describe("M6b W1 naming strangler · Pass · ≠ silent mass rename", () => {
  it("preferred @obscur names on W1 trio · @dweb aliases exist", () => {
    expect(readJson("packages/dweb-nostr/package.json").name).toBe("@obscur/nostr");
    expect(readJson("packages/dweb-transport-contracts/package.json").name).toBe(
      "@obscur/transport-contracts",
    );
    expect(readJson("packages/dweb-transport-nostr/package.json").name).toBe(
      "@obscur/transport-nostr",
    );

    expect(readJson("packages/dweb-nostr-alias/package.json").name).toBe("@dweb/nostr");
    expect(readJson("packages/dweb-transport-contracts-alias/package.json").name).toBe(
      "@dweb/transport-contracts",
    );
    expect(readJson("packages/dweb-transport-nostr-alias/package.json").name).toBe(
      "@dweb/transport-nostr",
    );

    expect(readText("packages/dweb-nostr-alias/package.json")).toContain("@obscur/nostr");
    expect(readText("packages/dweb-transport-contracts-alias/package.json")).toContain(
      "@obscur/transport-contracts",
    );
    expect(readText("packages/dweb-transport-nostr-alias/package.json")).toContain(
      "@obscur/transport-nostr",
    );
  });

  it("sibling packages prefer @obscur/transport-contracts", () => {
    for (const pkg of [
      "packages/dweb-transport-coordination/package.json",
      "packages/dweb-transport-team-relay/package.json",
      "packages/dweb-client-gateway/package.json",
      "packages/dweb-transport-nostr/package.json",
    ]) {
      expect(readText(pkg)).toContain("\"@obscur/transport-contracts\"");
    }
    expect(readText("packages/dweb-transport-nostr/src/nostr-transport-adapter.ts")).toContain(
      "@obscur/transport-contracts",
    );
  });

  it("naming Pass · checkpoint · verify wired · Cut13 refuse", () => {
    const naming = readText("docs/program/adapter-kit/naming.md");
    expect(naming).toMatch(/\*\*Pass\*\*/);
    expect(naming).toContain("@obscur/nostr");
    expect(naming).toContain("W1 done");
    expect(naming).toContain("dweb-nostr-alias");
    expect(naming).toMatch(/Cut 13|Cut13/);

    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-m6b-w1-naming.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    expect(readText(checkpoint)).toMatch(/\*\*Pass\*\*/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:m6b-w1-naming\"");
    expect(uiPkg).toContain("m6b-w1-naming.contract.test.ts");
  });
});
