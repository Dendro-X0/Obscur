import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4 DHT swarm CAS (lab)", () => {
  it("pins design · XOR swarm · transport · honesty · no features dump", () => {
    const design = readText("specs/backend/g4-dht-swarm-cas-design-2026-11.md");
    const swarm = readText("apps/desktop-ui/src/private-trust/dht-cas-swarm.ts");
    const soak = readText("apps/desktop-ui/src/private-trust/g4-dht-swarm-cas-soak.ts");

    expect(design).toContain("verify:g4-dht");
    expect(design).toContain("L-LAB-DHT");
    expect(design).toContain("L-XOR-LOOKUP");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/libp2p.*\*\*Pass\*\*/i);

    expect(swarm).toContain("createLabDhtCasSwarm");
    expect(swarm).toContain("xorDistanceHex");
    expect(swarm).toContain("asTransport");
    expect(swarm).toContain("findProviders");
    expect(swarm).not.toMatch(/from\s+["']@\/app\/features/);
    expect(swarm).not.toMatch(/from\s+["']libp2p/);
    expect(swarm).toContain("≠ production DHT");

    expect(soak).toContain("dhtSwarmCasClaimable");
    expect(soak).toContain("productionDhtPass: false");
    expect(soak).toContain("honestyNotProductionDht");
  });
});
