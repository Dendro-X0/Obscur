import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it } from "vitest";
import { readMp3dEncryptedCsEnv, runMp3dEncryptedCsSoak } from "./mp3d-encrypted-cs-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/mp3d-encrypted-cs-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/mp3d-encrypted-cs-soak-latest.md");

const loadDotEnvLocal = (): void => {
  const envPath = join(REPO_ROOT, "apps/pwa/.env.local");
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
    // Always refresh OBSCUR_MATRIX_* from .env.local (token rotates); leave other keys if set.
    if (key.startsWith("OBSCUR_MATRIX_") || !process.env[key]?.trim()) {
      process.env[key] = value;
    }
  }
};

beforeAll(() => {
  loadDotEnvLocal();
});

describe("MP3d encrypted CS soak", () => {
  it("blocks without operator env and never claims Olm Pass", async () => {
    const result = await runMp3dEncryptedCsSoak({
      homeserverUrl: "",
      userId: "",
      password: null,
      accessToken: null,
      roomId: null,
    });
    expect(result.classification).toBe("Blocked");
    expect(result.blockReason).toBe("operator");
    expect(result.encryptedRoomCsL2Pass).toBe(false);
    expect(result.olmClaimable).toBe(false);
    expect(result.matrix.honestyNotOlmPass).toBe(true);
  });

  it("writes soak artifact from current env (Pass or Blocked)", async () => {
    const env = readMp3dEncryptedCsEnv();
    const result = await runMp3dEncryptedCsSoak(env);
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
      `# MP3d encrypted CS soak

- Captured: ${capturedAt}
- Verdict: **${result.classification}**${result.blockReason ? ` (${result.blockReason})` : ""}
- encryptedRoomCsL2Pass: ${result.encryptedRoomCsL2Pass}
- olmClaimable: false
- Detail: ${result.detail}
- Homeserver: ${result.homeserverHost ?? "(none)"}
- Room: ${result.roomId ?? "(none)"}
- Event: ${result.eventId ?? "(none)"}

## Matrix

${Object.entries(result.matrix).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Non-claims

- Matrix Olm/E2EE Pass
- Invent Pass without live evidence
- Tor Verified / Soft L3 invent
`,
      "utf8",
    );
  }, 60_000);
});
