import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runG4DhtSwarmCasSoak } from "./g4-dht-swarm-cas-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/g4-dht-swarm-cas-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/g4-dht-swarm-cas-soak-latest.md");

describe("G4 DHT swarm CAS soak", () => {
  it("lab XOR announce→find→fetch · dhtSwarmCasClaimable · productionDhtPass false", async () => {
    const result = await runG4DhtSwarmCasSoak();
    expect(result.classification).toBe("Pass");
    expect(result.dhtSwarmCasClaimable).toBe(true);
    expect(result.dhtSwarmCasL1Pass).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.matrix.honestyNotProductionDht).toBe(true);
    expect(result.matrix.xorFindHit).toBe(true);

    mkdirSync(dirname(OUT_JSON), { recursive: true });
    const capturedAt = new Date().toISOString();
    writeFileSync(OUT_JSON, `${JSON.stringify({ capturedAt, ...result }, null, 2)}\n`, "utf8");
    writeFileSync(
      OUT_MD,
      `# G4 DHT swarm CAS soak

- Captured: ${capturedAt}
- Verdict: **${result.classification}**
- dhtSwarmCasClaimable: ${result.dhtSwarmCasClaimable}
- dhtSwarmCasL1Pass: ${result.dhtSwarmCasL1Pass}
- productionDhtPass: false
- contentHash: ${result.contentHash ?? "n/a"}
- Detail: ${result.detail}

## Matrix

${Object.entries(result.matrix).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Non-claims

- Production DHT / libp2p / NAT / bootstrap internet
- Matrix mxc upload
- Tor Verified / Soft L3 invent / Olm
- Shell open of inbound bytes
`,
      "utf8",
    );
  });
});
