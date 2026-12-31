import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4 libp2p Kad CAS", () => {
  it("pins design · real libp2p crate · honesty · no features dump", () => {
    const design = readText("specs/backend/g4-libp2p-kad-cas-design-2026-11.md");
    const cargo = readText("packages/obscur-dht/Cargo.toml");
    const swarm = readText("packages/obscur-dht/src/swarm_node.rs");
    const workspace = readText("Cargo.toml");

    expect(design).toContain("verify:g4-libp2p");
    expect(design).toContain("L-REAL-LIBP2P");
    expect(design).toContain("productionDhtPass");
    expect(design).toContain("libp2pKadCasClaimable");

    expect(workspace).toContain("packages/obscur-dht");
    expect(cargo).toContain("name = \"obscur-dht\"");
    expect(cargo).toContain("libp2p");
    expect(cargo).toContain("kad");
    expect(cargo).toContain("request-response");

    expect(swarm).toContain("run_two_node_localhost_cas_soak");
    expect(swarm).toContain("start_providing");
    expect(swarm).toContain("get_providers");
    expect(swarm).toContain("production_dht_pass: false");
    expect(swarm).not.toMatch(/from\s+["']@\/app\/features/);
  });
});
