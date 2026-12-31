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

describe("M6b W3 naming strangler · Pass · ≠ silent mass rename", () => {
  it("preferred @obscur names on W3 residual · @dweb aliases exist", () => {
    expect(readJson("packages/dweb-core/package.json").name).toBe("@obscur/core");
    expect(readJson("packages/dweb-crdt/package.json").name).toBe("@obscur/crdt");
    expect(readJson("packages/db/package.json").name).toBe("@obscur/db");
    expect(readJson("packages/ui-kit/package.json").name).toBe("@obscur/ui-kit");
    expect(readJson("packages/dweb-transport-team-relay/package.json").name).toBe(
      "@obscur/transport-team-relay",
    );
    expect(readJson("packages/dweb-client-gateway/package.json").name).toBe(
      "@obscur/client-gateway",
    );

    expect(readJson("packages/dweb-core-alias/package.json").name).toBe("@dweb/core");
    expect(readJson("packages/dweb-crdt-alias/package.json").name).toBe("@dweb/crdt");
    expect(readJson("packages/db-alias/package.json").name).toBe("@dweb/db");
    expect(readJson("packages/ui-kit-alias/package.json").name).toBe("@dweb/ui-kit");
    expect(readJson("packages/dweb-transport-team-relay-alias/package.json").name).toBe(
      "@dweb/transport-team-relay",
    );
    expect(readJson("packages/dweb-client-gateway-alias/package.json").name).toBe(
      "@dweb/client-gateway",
    );
  });

  it("W3 packages / siblings prefer @obscur peers where applicable", () => {
    expect(readText("packages/dweb-client-gateway/package.json")).toContain("\"@obscur/core\"");
    expect(readText("packages/dweb-auth/package.json")).toContain("\"@obscur/core\"");
    expect(readText("packages/dweb-nostr/package.json")).toContain("\"@obscur/core\"");
    expect(readText("packages/obscur-dm-engine/package.json")).toContain("\"@obscur/db\"");
    expect(readText("packages/dweb-auth/src/ports/identity-root-port.ts")).toContain(
      "@obscur/core",
    );
  });

  it("naming Pass W3 · checkpoint · verify wired · Cut13 refuse", () => {
    const naming = readText("docs/program/adapter-kit/naming.md");
    expect(naming).toMatch(/\*\*Pass\*\*/);
    expect(naming).toContain("@obscur/core");
    expect(naming).toContain("W3");
    expect(naming).toContain("dweb-core-alias");
    expect(naming).toContain("Implement M6b W3");
    expect(naming).toMatch(/Cut 13|Cut13/);

    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-m6b-w3-naming.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    expect(readText(checkpoint)).toMatch(/\*\*Pass\*\*/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:m6b-w3-naming\"");
    expect(uiPkg).toContain("m6b-w3-naming.contract.test.ts");
  });
});
