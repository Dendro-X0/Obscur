/**
 * K84 — B4 L2 schedule soak · Soft L3 invent not claimed · B4 Pass not claimed.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runB4MeshSoftL3ScheduleL2Soak } from "./b4-mesh-soft-l3-schedule-l2-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/k84-b4-mesh-soft-l3-schedule-l2-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/k84-b4-mesh-soft-l3-schedule-l2-soak-latest.md");

describe("runB4MeshSoftL3ScheduleL2Soak", () => {
  it("proves G1–G3 LabReadiness and refuses Soft L3 / B4 Pass", async () => {
    const result = await runB4MeshSoftL3ScheduleL2Soak({
      repoRoot: REPO_ROOT,
      artifactRetained: true,
    });
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("LabReadiness");
    expect(result.labReadinessOk).toBe(true);
    expect(result.b4PassClaimable).toBe(false);
    expect(result.softL3PassClaimable).toBe(false);
    expect(result.meshSchedulePassClaimable).toBe(false);
    expect(result.matrix.g1ScopeFreezeOk).toBe(true);
    expect(result.matrix.g2KernelCallableOk).toBe(true);
    expect(result.matrix.g3SoftL3ScheduleFaceOk).toBe(true);
    expect(result.matrix.g4DualDeviceMeshL2).toBe(false);
    expect(result.matrix.g5ArtifactRetained).toBe(true);
    expect(result.localSoftL3ContactL2Pass).toBe(true);

    const artifact = {
      capturedAt: new Date().toISOString(),
      tip: "K84 / #2163",
      classification: result.classification,
      b4PassClaimable: false,
      softL3PassClaimable: false,
      meshSchedulePassClaimable: false,
      matrix: result.matrix,
      detail: result.detail,
      nonClaims: [
        "Soft L3 Fixed Pass invent",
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
        "# K84 B4 mesh Soft L3 schedule L2 soak",
        "",
        `- Captured: ${artifact.capturedAt}`,
        `- Classification: **${artifact.classification}**`,
        `- b4PassClaimable: false`,
        `- softL3PassClaimable: false`,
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
});
