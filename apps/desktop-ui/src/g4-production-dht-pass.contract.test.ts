import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4 productionDhtPass", () => {
  it("pins design · remote env gate · never invents localhost Pass", () => {
    const design = readText("specs/backend/g4-production-dht-pass-design-2026-11.md");
    const cargo = readText("packages/obscur-dht/Cargo.toml");
    const prod = readText("packages/obscur-dht/src/production_dht.rs");

    expect(design).toContain("verify:g4-dht-prod");
    expect(design).toContain("OBSCUR_DHT_REMOTE_MULTIADDR");
    expect(design).toContain("productionDhtPass");
    expect(design).toContain("Blocked");

    expect(cargo).toContain("\"dcutr\"");
    expect(cargo).toContain("\"autonat\"");

    expect(prod).toContain("OBSCUR_DHT_REMOTE_MULTIADDR");
    expect(prod).toContain("production_dht_pass");
    expect(prod).toContain("missing_OBSCUR_DHT_REMOTE_MULTIADDR");
    expect(prod).toContain("multiaddr_is_loopback");
    expect(prod).not.toMatch(/from\s+["']@\/app\/features/);
  });
});
