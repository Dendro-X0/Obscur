import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  softL3ContactMarketingClaimable,
  softL3DualDeviceMeshL2Met,
  softL3FixedMarketingClaimable,
  softL3LocalContactL2Met,
  softL3LocalPeerDemoteL2Met,
} from "./soft-l3-dual-device-l2";
import { runSoftL3DualDeviceL2Local } from "./soft-l3-dual-device-l2-local";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/r9c-soft-l3-dual-device-l2-local-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/r9c-soft-l3-dual-device-l2-local-latest.md");

describe("R9c Soft L3 dual-device L2 local", () => {
  it("records local Soft L3 contact cycle without mesh marketing claim", async () => {
    const result = await runSoftL3DualDeviceL2Local();
    expect(result.ok).toBe(true);
    expect(result.localPeerDemoteL2Pass).toBe(true);
    expect(result.localSoftL3ContactL2Pass).toBe(true);
    expect(result.matrix.reconnectAcceptTrusted).toBe(true);
    expect(result.dualDeviceSoftL3L2Pass).toBe(false);
    expect(result.softL3FixedClaimable).toBe(false);
    expect(result.softL3ContactClaimable).toBe(false);

    const artifact = {
      capturedAt: new Date().toISOString(),
      verdict: "LocalPass",
      localPeerDemoteL2Pass: true,
      localSoftL3ContactL2Pass: true,
      dualDeviceSoftL3L2Pass: false,
      softL3ContactDualDeviceL2Pass: false,
      softL3FixedClaimable: false,
      softL3ContactClaimable: false,
      matrix: result.matrix,
      reason: result.reason,
      nonClaims: [
        "Soft L3 Fixed marketing invent",
        "Soft L3 contact Pass invent without mesh named ask",
        "Continuity Pass invent",
        "Tor Verified",
        "Matrix Olm/E2EE",
        "PWA Soft L3 Requests invent",
      ],
    };
    expect(softL3LocalPeerDemoteL2Met(artifact)).toBe(true);
    expect(softL3LocalContactL2Met(artifact)).toBe(true);
    expect(softL3DualDeviceMeshL2Met(artifact)).toBe(false);
    expect(softL3FixedMarketingClaimable(artifact)).toBe(false);
    expect(softL3ContactMarketingClaimable(artifact)).toBe(false);

    mkdirSync(dirname(OUT_JSON), { recursive: true });
    writeFileSync(OUT_JSON, `${JSON.stringify(artifact, null, 2)}\n`, "utf8");
    writeFileSync(
      OUT_MD,
      [
        "# R9c Soft L3 dual-device L2 (local remaster Soft L3 contact cycle)",
        "",
        `- Captured: ${artifact.capturedAt}`,
        `- Verdict: **${artifact.verdict}**`,
        `- localPeerDemoteL2Pass: true`,
        `- localSoftL3ContactL2Pass: true`,
        `- dualDeviceSoftL3L2Pass: false`,
        `- Soft L3 Fixed claimable: false`,
        `- Soft L3 contact claimable: false`,
        `- Reason: ${artifact.reason}`,
        "",
        "## Matrix",
        "",
        ...Object.entries(artifact.matrix).map(([k, v]) => `- ${k}: ${v}`),
        "",
        "## Non-claims",
        "",
        ...artifact.nonClaims.map((c) => `- ${c}`),
        "",
      ].join("\n"),
      "utf8",
    );
  });
});
