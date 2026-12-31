import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runG4PeerCasBlobSoak } from "./g4-peer-cas-blob-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/g4-peer-cas-blob-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/g4-peer-cas-blob-soak-latest.md");

describe("G4 peer CAS blob soak", () => {
  it("Alice offer → Bob fetch+hash · preview · peerBlobCasClaimable", async () => {
    const result = await runG4PeerCasBlobSoak();
    expect(result.classification).toBe("Pass");
    expect(result.peerBlobCasClaimable).toBe(true);
    expect(result.peerBlobCasL1Pass).toBe(true);
    expect(result.matrix.honestyNotMatrixMxc).toBe(true);
    expect(result.matrix.hashVerified).toBe(true);

    mkdirSync(dirname(OUT_JSON), { recursive: true });
    const capturedAt = new Date().toISOString();
    writeFileSync(OUT_JSON, `${JSON.stringify({ capturedAt, ...result }, null, 2)}\n`, "utf8");
    writeFileSync(
      OUT_MD,
      `# G4 peer CAS blob soak

- Captured: ${capturedAt}
- Verdict: **${result.classification}**
- peerBlobCasClaimable: ${result.peerBlobCasClaimable}
- peerBlobCasL1Pass: ${result.peerBlobCasL1Pass}
- contentHash: ${result.contentHash ?? "n/a"}
- Detail: ${result.detail}

## Matrix

${Object.entries(result.matrix).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Non-claims

- Matrix mxc upload
- DHT / production P2P swarm
- Tor Verified / Soft L3 invent / Olm
- Shell open of inbound bytes
`,
      "utf8",
    );
  });
});
