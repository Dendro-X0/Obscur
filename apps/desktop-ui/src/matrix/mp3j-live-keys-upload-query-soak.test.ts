import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import {
  readMp3jLiveKeysEnv,
  runMp3jLiveKeysUploadQuerySoak,
} from "./mp3j-live-keys-upload-query-soak";

const REPO = join(__dirname, "..", "..", "..", "..");
const OUT_JSON = join(REPO, "docs/handoffs/mp3j-live-keys-upload-query-soak-latest.json");
const OUT_MD = join(REPO, "docs/handoffs/mp3j-live-keys-upload-query-soak-latest.md");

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
    if (key.startsWith("OBSCUR_MATRIX_") || !(key in process.env) || !process.env[key]?.trim()) {
      process.env[key] = value;
    }
  }
};

beforeAll(() => {
  loadDotEnvLocal();
});

describe("MP3j live keys upload/query soak", () => {
  it("runs Pass|Blocked and writes artifact · olmClaimable false", async () => {
    const result = await runMp3jLiveKeysUploadQuerySoak(readMp3jLiveKeysEnv());
    expect(result.olmClaimable).toBe(false);
    expect(["Pass", "Blocked"]).toContain(result.classification);

    mkdirSync(join(REPO, "docs/handoffs"), { recursive: true });
    writeFileSync(OUT_JSON, `${JSON.stringify(result, null, 2)}\n`, "utf8");
    const matrixLines = Object.entries(result.matrix)
      .map(([k, v]) => `- ${k}: **${v}**`)
      .join("\n");
    writeFileSync(
      OUT_MD,
      [
        "# MP3j live keys/upload + keys/query soak",
        "",
        `- Captured: ${new Date().toISOString()}`,
        `- Verdict: **${result.classification}**`,
        result.blockReason ? `- Block reason: \`${result.blockReason}\`` : "",
        `- keysUploadQueryL2Pass: **${result.keysUploadQueryL2Pass}**`,
        `- olmClaimable: **false**`,
        `- Detail: ${result.detail}`,
        result.homeserverHost ? `- HS: \`${result.homeserverHost}\`` : "",
        result.deviceId ? `- Device: \`${result.deviceId}\`` : "",
        "",
        "## Matrix",
        "",
        matrixLines,
        "",
        "## Non-claims",
        "",
        "- Olm Pass",
        "- MP3f dual_login / sendToDevice sync Pass",
        "- Soft L3 Fixed",
        "- Tor / DHT",
        "",
        "Spec: `specs/backend/matrix-mp3j-live-keys-upload-query-design-2026-11.md`",
        "",
      ].filter((line) => line !== undefined).join("\n"),
      "utf8",
    );
  }, 90_000);
});
