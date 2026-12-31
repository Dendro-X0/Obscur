import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { readMp2LiveHsEnv, runMp2LiveHsSoak } from "./mp2-live-hs-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/mp2-matrix-live-hs-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/mp2-matrix-live-hs-soak-latest.md");

describe("MP2 Matrix live-HS soak", () => {
  it("blocks without operator env and never claims Olm", async () => {
    const result = await runMp2LiveHsSoak({
      homeserverUrl: "",
      userId: "",
      password: null,
      accessToken: null,
      roomId: null,
    });
    expect(result.classification).toBe("Blocked");
    expect(result.blockReason).toBe("operator");
    expect(result.liveHsClaimable).toBe(false);
    expect(result.matrixLiveHsL2Pass).toBe(false);
    expect(result.olmClaimable).toBe(false);
    expect(result.matrix.honestyNotOlm).toBe(true);
  });

  it("writes soak artifact from current env (Pass or Blocked)", async () => {
    const env = readMp2LiveHsEnv();
    const result = await runMp2LiveHsSoak(env);
    expect(result.olmClaimable).toBe(false);
    if (!env.homeserverUrl) {
      expect(result.classification).toBe("Blocked");
      expect(result.blockReason).toBe("operator");
    }

    mkdirSync(dirname(OUT_JSON), { recursive: true });
    const capturedAt = new Date().toISOString();
    writeFileSync(OUT_JSON, `${JSON.stringify({ capturedAt, ...result }, null, 2)}\n`, "utf8");
    writeFileSync(
      OUT_MD,
      `# MP2 Matrix live-HS soak

- Captured: ${capturedAt}
- Verdict: **${result.classification}**${result.blockReason ? ` (${result.blockReason})` : ""}
- liveHsClaimable: ${result.liveHsClaimable}
- matrixLiveHsL2Pass: ${result.matrixLiveHsL2Pass}
- olmClaimable: false
- Detail: ${result.detail}
- Homeserver: ${result.homeserverHost ?? "(none)"}
- Room: ${result.roomId ?? "(none)"}
- Event: ${result.eventId ?? "(none)"}

## Matrix

${Object.entries(result.matrix).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Non-claims

- Matrix Olm/E2EE
- Invent Pass without live evidence
- Tor Verified / Soft L3 invent
`,
      "utf8",
    );
  }, 60_000);
});
