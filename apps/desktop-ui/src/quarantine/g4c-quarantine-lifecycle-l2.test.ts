import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runG4cQuarantineLifecycleL2 } from "./g4c-quarantine-lifecycle-l2";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/g4c-quarantine-lifecycle-l2-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/g4c-quarantine-lifecycle-l2-soak-latest.md");

describe("G4c quarantine lifecycle L2", () => {
  it("passes local matrix and refuses wire self-send claim", async () => {
    const result = await runG4cQuarantineLifecycleL2();
    expect(result.localQuarantineLifecycleL2Pass).toBe(true);
    expect(result.liveWireSelfSendClaimable).toBe(false);
    expect(result.g4WireSelfSendPass).toBe(false);
    expect(result.ok).toBe(true);

    mkdirSync(dirname(OUT_JSON), { recursive: true });
    writeFileSync(OUT_JSON, `${JSON.stringify({
      capturedAt: new Date().toISOString(),
      ...result,
    }, null, 2)}\n`, "utf8");
    writeFileSync(OUT_MD, `# G4c quarantine lifecycle L2 soak

- Captured: ${new Date().toISOString()}
- Verdict: **Local L2 Pass** · wire self-send **not** claimed
- Reason: ${result.reason}

## Matrix

${Object.entries(result.matrix).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Non-claims

- Wire self-send Pass
- AV / Soft L3 / Tor / Matrix Olm
- System open
`, "utf8");
  });
});
