import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import {
  readMp3fOlmCsEnv,
  runMp3fOlmCsToDeviceSoak,
} from "./mp3f-olm-cs-to-device-soak";

const REPO = join(__dirname, "..", "..", "..", "..");
const OUT_JSON = join(REPO, "docs/handoffs/mp3f-olm-cs-to-device-soak-latest.json");
const OUT_MD = join(REPO, "docs/handoffs/mp3f-olm-cs-to-device-soak-latest.md");

/** Same loader as scripts/matrix-atom-a-soak.mjs — never commit secrets. */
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

describe("MP3f Olm CS to-device soak", () => {
  it("runs Pass|Blocked and writes artifact · olmClaimable false", async () => {
    const result = await runMp3fOlmCsToDeviceSoak(readMp3fOlmCsEnv());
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
        "# MP3f Olm CS to-device soak",
        "",
        `- Captured: ${new Date().toISOString()}`,
        `- Verdict: **${result.classification}**`,
        result.blockReason ? `- Block reason: \`${result.blockReason}\`` : "",
        `- olmCsToDeviceL2Pass: **${result.olmCsToDeviceL2Pass}**`,
        `- csSessionMode: \`${result.csSessionMode ?? "null"}\``,
        `- olmClaimable: **false**`,
        `- Detail: ${result.detail}`,
        result.homeserverHost ? `- HS: \`${result.homeserverHost}\`` : "",
        result.roomId ? `- Room: \`${result.roomId}\`` : "",
        "",
        "## Matrix",
        "",
        matrixLines,
        "",
        "## Non-claims",
        "",
        "- Olm Pass",
        "- keys/upload+claim product",
        "- Soft L3 Fixed",
        "- Tor / DHT",
        "",
        "Spec: `specs/backend/matrix-mp3f-olm-cs-to-device-design-2026-11.md`",
        "",
      ].filter(Boolean).join("\n"),
      "utf8",
    );

    expect(result.matrix.honestyNotOlmPass).toBe(true);
  }, 120_000);
});
