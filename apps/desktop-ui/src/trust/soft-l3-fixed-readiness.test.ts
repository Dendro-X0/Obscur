import { describe, expect, it } from "vitest";
import {
  evaluateSoftL3FixedReadiness,
  remasterSoftL3FixedReadinessInput,
  remasterSoftL3FixedReadinessInputFromMeshArtifact,
} from "./soft-l3-fixed-readiness";

describe("soft-l3-fixed-readiness (R9b / R19)", () => {
  it("remaster default: peer demote met · dual-device Soft L3 L2 owed · not claimable", () => {
    const report = evaluateSoftL3FixedReadiness(remasterSoftL3FixedReadinessInput());
    expect(report.fixedClaimable).toBe(false);
    expect(report.criteria.find((c) => c.id === "peer_demote_notify")?.state).toBe("met");
    expect(report.criteria.find((c) => c.id === "dual_device_soft_l3_l2")?.state).toBe("owed");
    expect(report.honesty).toContain("not claimed");
  });

  it("claimable only when all criteria met", () => {
    const report = evaluateSoftL3FixedReadiness(remasterSoftL3FixedReadinessInput({
      dualDeviceSoftL3L2Pass: true,
    }));
    expect(report.fixedClaimable).toBe(true);
    expect(report.owedCount).toBe(0);
  });

  it("R19 mesh artifact Pass flips dual-device criterion · local alone does not", () => {
    const fromLocal = remasterSoftL3FixedReadinessInputFromMeshArtifact({
      verdict: "LocalPass",
      localPeerDemoteL2Pass: true,
      dualDeviceSoftL3L2Pass: false,
    });
    expect(fromLocal.dualDeviceSoftL3L2Pass).toBe(false);

    const fromMesh = remasterSoftL3FixedReadinessInputFromMeshArtifact({
      verdict: "Pass",
      dualDeviceSoftL3L2Pass: true,
      softL3FixedClaimable: false,
    });
    expect(fromMesh.dualDeviceSoftL3L2Pass).toBe(true);
    const report = evaluateSoftL3FixedReadiness(fromMesh);
    expect(report.fixedClaimable).toBe(true);
    expect(report.criteria.find((c) => c.id === "dual_device_soft_l3_l2")?.state).toBe("met");
  });
});
