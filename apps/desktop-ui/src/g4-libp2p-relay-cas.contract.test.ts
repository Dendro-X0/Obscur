import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4 libp2p relay CAS", () => {
  it("pins design · relay feature · three-node soak · honesty", () => {
    const design = readText("specs/backend/g4-libp2p-relay-cas-design-2026-11.md");
    const cargo = readText("packages/obscur-dht/Cargo.toml");
    const relay = readText("packages/obscur-dht/src/relay_cas.rs");

    expect(design).toContain("verify:g4-libp2p-relay");
    expect(design).toContain("libp2pRelayCasClaimable");
    expect(design).toContain("productionDhtPass false");

    expect(cargo).toContain("\"relay\"");
    expect(relay).toContain("run_three_node_relay_cas_soak");
    expect(relay).toContain("P2pCircuit");
    expect(relay).toContain("with_relay_client");
    expect(relay).toContain("production_dht_pass: false");
    expect(relay).not.toMatch(/from\s+["']@\/app\/features/);
  });
});
