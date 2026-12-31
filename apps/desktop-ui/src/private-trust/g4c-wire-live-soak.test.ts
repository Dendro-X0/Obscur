import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runG4cWireLiveSoak } from "./g4c-wire-live-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/g4c-wire-live-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/g4c-wire-live-soak-latest.md");

describe("G4c-wire live soak", () => {
  it("passes T3 pointer self-send and never claims peer blob CAS", async () => {
    const result = await runG4cWireLiveSoak();
    expect(result.classification).toBe("Pass");
    expect(result.liveWireSelfSendClaimable).toBe(true);
    expect(result.g4WireSelfSendPass).toBe(true);
    expect(result.peerBlobCasClaimable).toBe(false);
    expect(result.matrix.honestyNotPeerBlob).toBe(true);

    mkdirSync(dirname(OUT_JSON), { recursive: true });
    const capturedAt = new Date().toISOString();
    writeFileSync(OUT_JSON, `${JSON.stringify({ capturedAt, ...result }, null, 2)}\n`, "utf8");
    writeFileSync(
      OUT_MD,
      `# G4c-wire live soak

- Captured: ${capturedAt}
- Verdict: **${result.classification}**
- liveWireSelfSendClaimable: ${result.liveWireSelfSendClaimable}
- g4WireSelfSendPass: ${result.g4WireSelfSendPass}
- peerBlobCasClaimable: false
- Detail: ${result.detail}

## Matrix

${Object.entries(result.matrix).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Non-claims

- Peer CAS blob fetch / download
- Matrix mxc upload
- Tor Verified / Soft L3 invent / Olm
`,
      "utf8",
    );
  });
});
