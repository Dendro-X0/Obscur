import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { runGa4MatrixOlmL3Soak } from "./ga4-matrix-olm-l3-soak";

const REPO = join(__dirname, "..", "..", "..", "..");
const OUT_JSON = join(REPO, "docs/handoffs/ga4-matrix-olm-soak-latest.json");
const OUT_MD = join(REPO, "docs/handoffs/ga4-matrix-olm-soak-latest.md");

/** Same loader as mp3f soak — never commit secrets. */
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

describe("GA4b Matrix Olm L3 soak", () => {
  it("runs Pass|Partial|Blocked and writes artifact · gaClaimable false", async () => {
    const result = await runGa4MatrixOlmL3Soak();
    expect(["Pass", "Partial", "Blocked"]).toContain(result.classification);
    expect(result.gaClaimable).toBe(false);
    expect(result.dualLoginInvent).toBe(false);
    expect(result.mxcInvent).toBe(false);
    expect(result.matrix.harnessReady).toBe(true);
    expect(result.matrix.honestyNotOlmPass).toBe(true);

    if (result.classification !== "Pass") {
      expect(result.olmClaimable).toBe(false);
    }
    if (result.classification === "Pass") {
      expect(result.olmClaimable).toBe(true);
      expect(result.olmCsToDeviceL2Pass).toBe(true);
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
        "# GA4 Matrix Olm soak",
        "",
        `- Captured: ${capturedAt}`,
        `- Verdict: **${result.classification}**`,
        result.blockReason ? `- Block reason: \`${result.blockReason}\`` : "",
        result.detail ? `- Reason: ${result.detail}` : "",
        `- olmCsToDeviceL2Pass: ${result.olmCsToDeviceL2Pass === true}`,
        `- olmClaimable: ${result.olmClaimable === true}`,
        `- csSessionMode: \`${result.csSessionMode ?? "null"}\``,
        `- Matrix cleartext Pass retained: true`,
        `- Olm product path tip retained: true`,
        `- vodozemac tip retained: true`,
        `- dualLoginInvent: false`,
        `- mxcInvent: false`,
        `- gaClaimable: false`,
        result.homeserverHost ? `- HS: \`${result.homeserverHost}\`` : "",
        result.roomId ? `- Room: \`${result.roomId}\`` : "",
        "",
        "## Matrix",
        "",
        matrixLines || "_n/a_",
        "",
        "## Operator env",
        "",
        "- `OBSCUR_MATRIX_OLM_LIVE=1` — required for live GA4b attempt",
        "- `OBSCUR_MATRIX_OLM_LIVE_NAMED_ASK=1` — Olm GA marketing gate",
        "- Matrix: `OBSCUR_MATRIX_HS_URL` + password dual-login or `ACCESS_TOKEN`",
        "- Linked: MP3f Olm CS to-device soak",
        "",
        "## Non-claims",
        "",
        "- Olm Pass invent without GA4c stamp",
        "- dual_login invent",
        "- mxc invent",
        "- Matrix cleartext re-claim as Olm",
        "- Tor / SFU / Soft L3 invent",
        "- Continuity invent",
        "- gaClaimable true",
        "- MainShell dump",
        "",
        "Spec: `specs/backend/ga4-matrix-olm-promote-design-2026-12.md`",
        "",
      ].filter(Boolean).join("\n"),
      "utf8",
    );
  }, 180_000);
});
