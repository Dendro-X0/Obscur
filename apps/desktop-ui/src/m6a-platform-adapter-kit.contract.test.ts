import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("M6a Platform adapter kit · Pass · Landed (L1) retained · ≠ SDK Pass invent", () => {
  it("kit shelf docs present · ports/inventory/consume/honesty/published-adapter", () => {
    const root = "docs/program/adapter-kit";
    for (const file of [
      "README.md",
      "ports-map.md",
      "package-inventory.md",
      "consume-path.md",
      "honesty.md",
      "published-adapter.md",
    ]) {
      expect(existsSync(join(REPO_ROOT, root, file))).toBe(true);
    }
    const readme = readText(`${root}/README.md`);
    expect(readme).toMatch(/M6a Pass/);
    expect(readme).toMatch(/Landed \(L1/);
    expect(readme).toContain("adapter kit");
    expect(readme).toContain("≠");
    expect(readme).toMatch(/Cut 13|Cut13/);

    const ports = readText(`${root}/ports-map.md`);
    expect(ports).toContain("CarrierPort");
    expect(ports).toContain("@obscur/engine-contracts");
    expect(ports).toContain("ContinuityPorts");
    expect(ports).toContain("TrustPorts");
    expect(ports).toContain("PrivateTrustHomePorts");
    expect(ports).not.toMatch(/from ["']@\/app\/features/);

    const inventory = readText(`${root}/package-inventory.md`);
    expect(inventory).toContain("obscur-engine-contracts");
    expect(inventory).toContain("obscur-protocol-nostr");
    expect(inventory).toContain("dweb-");
    expect(inventory).toMatch(/Abandoned|abandoned/);

    const consume = readText(`${root}/consume-path.md`);
    expect(consume).toContain("MainShell");
    expect(consume).toContain("@obscur/engine-contracts");
    expect(consume).toMatch(/\*\*Pass\*\*/);

    const published = readText(`${root}/published-adapter.md`);
    expect(published).toMatch(/\*\*Pass\*\*/);
    expect(published).toContain("@obscur/engine-contracts");
    expect(published).toContain("CarrierPort");
    expect(published).toContain("MainShell");

    const honesty = readText(`${root}/honesty.md`);
    expect(honesty).toContain("PromotePaused");
    expect(honesty).toContain("SDK");
  });

  it("inventory critical paths exist on disk", () => {
    expect(existsSync(join(REPO_ROOT, "packages/libobscur/src/carriers/mod.rs"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "packages/obscur-engine-contracts/package.json"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "packages/obscur-protocol-nostr/package.json"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/continuity/ports.ts"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/trust/ports.ts"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/private-trust/ports.ts"))).toBe(true);
  });

  it("design M6a Pass · checkpoint · soak artifact · verify wired", () => {
    const design = readText("specs/backend/m6-platform-sdk-design-2026-11.md");
    expect(design).toMatch(/M6a Pass/);
    expect(design).toMatch(/Landed \(L1\)/);
    expect(design).toContain("docs/program/adapter-kit");
    expect(design).toContain("adapter kit");
    expect(design).toContain("CarrierPort");
    expect(design).toContain("verify:m6a-platform-adapter-kit");
    expect(design).toContain("soak:m6a-adapter-kit-consume");
    expect(design).toContain("published-adapter");

    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-m6a-platform-adapter-kit.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const text = readText(checkpoint);
    expect(text).toMatch(/\*\*Pass\*\*/);
    expect(text).toMatch(/Landed \(L1/);
    expect(text).toMatch(/≠ SDK Pass/i);

    const soakMd = "docs/handoffs/m6a-adapter-kit-consume-soak-latest.md";
    const soakJson = "docs/handoffs/m6a-adapter-kit-consume-soak-latest.json";
    expect(existsSync(join(REPO_ROOT, soakMd))).toBe(true);
    expect(existsSync(join(REPO_ROOT, soakJson))).toBe(true);
    expect(readText(soakMd)).toMatch(/m6aPassClaimable:\s*true/);
    expect(readText(soakJson)).toContain("\"m6aPassClaimable\": true");

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:m6a-platform-adapter-kit\"");
    expect(rootPkg).toContain("\"soak:m6a-adapter-kit-consume\"");
    expect(uiPkg).toContain("m6a-platform-adapter-kit.contract.test.ts");
  });
});
