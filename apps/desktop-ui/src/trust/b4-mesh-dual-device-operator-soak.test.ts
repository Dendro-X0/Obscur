/**
 * K85 — B4 mesh dual-device operator soak · Soft L3 invent not claimed · B4 Pass not claimed from lab.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runB4MeshDualDeviceOperatorSoak } from "./b4-mesh-dual-device-operator-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/k85-b4-mesh-dual-device-operator-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/k85-b4-mesh-dual-device-operator-soak-latest.md");

describe("runB4MeshDualDeviceOperatorSoak", () => {
  it("lab_local proves harness ready and refuses Soft L3 / B4 Pass", async () => {
    const result = await runB4MeshDualDeviceOperatorSoak({
      repoRoot: REPO_ROOT,
      soakKind: "lab_local",
      artifactRetained: true,
    });
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("OperatorHarnessReady");
    expect(result.b4PassClaimable).toBe(false);
    expect(result.softL3PassClaimable).toBe(false);
    expect(result.meshSchedulePassClaimable).toBe(false);
    expect(result.matrix.g4DualDeviceMeshL2).toBe(false);
    expect(result.matrix.g1ScopeFreezeOk).toBe(true);
    expect(result.matrix.g3SoftL3ScheduleFaceOk).toBe(true);

    const artifact = {
      capturedAt: new Date().toISOString(),
      tip: "K85 / #2164",
      classification: result.classification,
      b4PassClaimable: false,
      softL3PassClaimable: false,
      soakKind: result.soakKind,
      matrix: result.matrix,
      detail: result.detail,
      nonClaims: [
        "Soft L3 Fixed Pass invent from lab_local",
        "Soft L3 contact Pass invent",
        "B4 mesh schedule Pass invent",
        "B3 Pass invent",
        "backend complete",
        "Tor Verified",
      ],
    };
    mkdirSync(dirname(OUT_JSON), { recursive: true });
    writeFileSync(OUT_JSON, `${JSON.stringify(artifact, null, 2)}\n`, "utf8");
    writeFileSync(
      OUT_MD,
      [
        "# K85 B4 mesh dual-device operator soak (lab_local harness)",
        "",
        `- Captured: ${artifact.capturedAt}`,
        `- Classification: **${artifact.classification}**`,
        `- b4PassClaimable: false`,
        `- softL3PassClaimable: false`,
        `- soakKind: ${artifact.soakKind}`,
        `- Detail: ${artifact.detail}`,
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

  it("mesh_dual_device without artifact is Blocked", async () => {
    const result = await runB4MeshDualDeviceOperatorSoak({
      repoRoot: REPO_ROOT,
      soakKind: "mesh_dual_device",
    });
    expect(result.ok).toBe(false);
    expect(result.classification).toBe("Blocked");
    expect(result.b4PassClaimable).toBe(false);
    expect(result.softL3PassClaimable).toBe(false);
  });

  it("mesh artifact without marketing named-ask flags refuses Pass", async () => {
    const result = await runB4MeshDualDeviceOperatorSoak({
      repoRoot: REPO_ROOT,
      soakKind: "mesh_dual_device",
      artifactRetained: true,
      meshArtifact: {
        verdict: "Pass",
        dualDeviceSoftL3L2Pass: true,
        softL3ContactDualDeviceL2Pass: true,
        softL3FixedClaimable: false,
        softL3ContactClaimable: false,
      },
    });
    expect(result.matrix.g4DualDeviceMeshL2).toBe(true);
    expect(result.b4PassClaimable).toBe(false);
    expect(result.classification).not.toBe("Pass");
  });
});
