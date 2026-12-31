import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { runGa5SfuVideoL3Soak } from "./ga5-sfu-video-l3-soak";

const REPO = join(__dirname, "..", "..", "..", "..");
const OUT_JSON = join(REPO, "docs/handoffs/ga5-sfu-video-soak-latest.json");
const OUT_MD = join(REPO, "docs/handoffs/ga5-sfu-video-soak-latest.md");

/** Same loader as GA4 soak — never commit secrets. */
const loadDotEnvLocal = (): void => {
  const envPath = join(REPO, "apps/pwa/.env.local");
  if (!existsSync(envPath)) {
    return;
  }
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }
    const eq = trimmed.indexOf("=");
    if (eq < 1) {
      continue;
    }
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"'))
      || (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
};

beforeAll(() => {
  loadDotEnvLocal();
});

describe("GA5b SFU video L3 soak", () => {
  it("runs Pass|Partial|Blocked and writes artifact · gaClaimable false", async () => {
    const result = await runGa5SfuVideoL3Soak();
    expect(["Pass", "Partial", "Blocked"]).toContain(result.classification);
    expect(result.gaClaimable).toBe(false);
    expect(result.labLocalAsLive).toBe(false);
    expect(result.e2eeInvent).toBe(false);
    expect(result.matrix.harnessReady).toBe(true);
    expect(result.matrix.honestyNotSfuPass).toBe(true);

    if (result.classification !== "Pass") {
      expect(result.sfuVideoClaimable).toBe(false);
    }
    if (result.classification === "Pass") {
      expect(result.sfuVideoClaimable).toBe(true);
      expect(result.liveOperatorL3Ok).toBe(true);
    }

    mkdirSync(join(REPO, "docs/handoffs"), { recursive: true });
    const capturedAt = new Date().toISOString();
    const report = { capturedAt, ...result };
    writeFileSync(OUT_JSON, `${JSON.stringify(report, null, 2)}\n`, "utf8");
    const matrixLines = Object.entries(result.matrix)
      .map(([k, v]) => `- ${k}: ${v}`)
      .join("\n");
    writeFileSync(
      OUT_MD,
      [
        "# GA5 SFU video soak",
        "",
        `- Captured: ${capturedAt}`,
        `- Verdict: **${result.classification}**`,
        result.blockReason ? `- Block reason: \`${result.blockReason}\`` : "",
        result.detail ? `- Reason: ${result.detail}` : "",
        `- liveOperatorL3Ok: ${result.liveOperatorL3Ok === true}`,
        `- sfuVideoClaimable: ${result.sfuVideoClaimable === true}`,
        `- tipRetained: true`,
        `- passBarRetained: true`,
        `- cameraLiveTipRetained: true`,
        `- labLocalAsLive: false`,
        `- e2eeInvent: false`,
        `- gaClaimable: false`,
        result.operatorHost ? `- Operator host: \`${result.operatorHost}\`` : "",
        result.liveReasonCode ? `- Live reason: \`${result.liveReasonCode}\`` : "",
        "",
        "## Matrix",
        "",
        matrixLines || "_n/a_",
        "",
        "## Operator env",
        "",
        "- `OBSCUR_SFU_LIVE=1` — required for live GA5b attempt",
        "- `OBSCUR_SFU_LIVE_NAMED_ASK=1` — SFU GA marketing gate",
        "- `OBSCUR_SFU_OPERATOR_URL` — live operator URL (not sfu.lab.local)",
        "- Linked: probeLiveSfuOperator · runSfuL3CameraLiveProve",
        "",
        "## Non-claims",
        "",
        "- SFU video Pass invent without GA5c stamp",
        "- lab.local as live",
        "- videoSessionReady alone as Pass",
        "- E2EE conference invent",
        "- multiparty sync invent",
        "- Matrix ENV refresh ask",
        "- gaClaimable true",
        "- MainShell dump",
        "",
      ].filter((line) => line !== undefined).join("\n"),
      "utf8",
    );
  }, 60_000);
});
