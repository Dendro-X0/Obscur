/**
 * K85 / #2164 — B4 mesh dual-device named-ask / operator soak harness.
 * Pass only when soakKind === "mesh_dual_device" and mesh L2 artifact mets + G5.
 * lab_local · L1 default · ≠ Soft L3 invent · ≠ B4 Pass · ≠ Tor Verified.
 */

import {
  softL3ContactDualDeviceMeshL2Met,
  softL3ContactMarketingClaimable,
  softL3DualDeviceMeshL2Met,
  softL3FixedMarketingClaimable,
  type SoftL3DualDeviceL2Artifact,
} from "./soft-l3-dual-device-l2";
import { runB4MeshSoftL3ScheduleL2Soak } from "./b4-mesh-soft-l3-schedule-l2-soak";

export type B4MeshDualDeviceSoakKind = "lab_local" | "mesh_dual_device";

export type B4MeshDualDeviceOperatorMatrix = {
  g1ScopeFreezeOk: boolean;
  g2KernelCallableOk: boolean;
  g3SoftL3ScheduleFaceOk: boolean;
  g4DualDeviceMeshL2: boolean;
  g5ArtifactRetained: boolean;
  honestyNotInventFromLocal: true;
};

export type B4MeshDualDeviceOperatorSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "OperatorHarnessReady" | "Blocked";
  labPathOk: boolean;
  /** True only when classification is Pass. */
  b4PassClaimable: boolean;
  softL3PassClaimable: boolean;
  meshSchedulePassClaimable: boolean;
  soakKind: B4MeshDualDeviceSoakKind;
  matrix: B4MeshDualDeviceOperatorMatrix;
  detail: string;
}>;

export type B4MeshDualDeviceOperatorSoakParams = Readonly<{
  repoRoot: string;
  soakKind?: B4MeshDualDeviceSoakKind;
  meshArtifact?: SoftL3DualDeviceL2Artifact | null;
  artifactRetained?: boolean;
}>;

export const runB4MeshDualDeviceOperatorSoak = async (
  params: B4MeshDualDeviceOperatorSoakParams,
): Promise<B4MeshDualDeviceOperatorSoakResult> => {
  const soakKind: B4MeshDualDeviceSoakKind = params.soakKind ?? "lab_local";
  const base = await runB4MeshSoftL3ScheduleL2Soak({
    repoRoot: params.repoRoot,
    artifactRetained: params.artifactRetained,
  });

  if (soakKind === "mesh_dual_device" && !params.meshArtifact) {
    return {
      ok: false,
      classification: "Blocked",
      labPathOk: base.labReadinessOk,
      b4PassClaimable: false,
      softL3PassClaimable: false,
      meshSchedulePassClaimable: false,
      soakKind,
      matrix: {
        g1ScopeFreezeOk: base.matrix.g1ScopeFreezeOk,
        g2KernelCallableOk: base.matrix.g2KernelCallableOk,
        g3SoftL3ScheduleFaceOk: base.matrix.g3SoftL3ScheduleFaceOk,
        g4DualDeviceMeshL2: false,
        g5ArtifactRetained: false,
        honestyNotInventFromLocal: true,
      },
      detail:
        "B4 mesh Blocked — mesh_dual_device requires injected meshArtifact · ≠ invent Soft L3 Pass",
    };
  }

  const artifact = params.meshArtifact ?? null;
  const g4DualDeviceMeshL2 = (
    soakKind === "mesh_dual_device"
    && (
      softL3DualDeviceMeshL2Met(artifact)
      || softL3ContactDualDeviceMeshL2Met(artifact)
    )
  );
  const g5ArtifactRetained = Boolean(params.artifactRetained);
  const matrix: B4MeshDualDeviceOperatorMatrix = {
    g1ScopeFreezeOk: base.matrix.g1ScopeFreezeOk,
    g2KernelCallableOk: base.matrix.g2KernelCallableOk,
    g3SoftL3ScheduleFaceOk: base.matrix.g3SoftL3ScheduleFaceOk,
    g4DualDeviceMeshL2,
    g5ArtifactRetained,
    honestyNotInventFromLocal: true,
  };

  const pathOk = (
    matrix.g1ScopeFreezeOk
    && matrix.g2KernelCallableOk
    && matrix.g3SoftL3ScheduleFaceOk
  );

  const marketingOk = (
    softL3FixedMarketingClaimable(artifact)
    || softL3ContactMarketingClaimable(artifact)
  );

  const passOk = (
    soakKind === "mesh_dual_device"
    && pathOk
    && matrix.g4DualDeviceMeshL2
    && matrix.g5ArtifactRetained
    && marketingOk
  );

  if (passOk) {
    return {
      ok: true,
      classification: "Pass",
      labPathOk: true,
      b4PassClaimable: true,
      softL3PassClaimable: true,
      meshSchedulePassClaimable: true,
      soakKind,
      matrix,
      detail:
        "B4 Pass — mesh dual-device Soft L3 L2 + G5 · freeze B4 / Soft L3 may Land",
    };
  }

  if (soakKind === "lab_local" && pathOk && !matrix.g4DualDeviceMeshL2) {
    return {
      ok: true,
      classification: "OperatorHarnessReady",
      labPathOk: true,
      b4PassClaimable: false,
      softL3PassClaimable: false,
      meshSchedulePassClaimable: false,
      soakKind,
      matrix,
      detail:
        "B4 OperatorHarnessReady — G1–G3 lab_local · G4 mesh dual-device owed · ≠ Soft L3/B4 Pass",
    };
  }

  return {
    ok: false,
    classification: "Blocked",
    labPathOk: pathOk,
    b4PassClaimable: false,
    softL3PassClaimable: false,
    meshSchedulePassClaimable: false,
    soakKind,
    matrix,
    detail: pathOk && soakKind === "mesh_dual_device" && matrix.g4DualDeviceMeshL2 && !g5ArtifactRetained
      ? "B4 mesh path ok · G5 artifact not retained · ≠ invent Pass"
      : pathOk && soakKind === "mesh_dual_device" && !marketingOk
        ? "B4 mesh G4 met · marketing claimable false (named ask env) · ≠ invent Soft L3 Pass"
        : "B4 mesh incomplete · ≠ invent Soft L3 / B4 Pass",
  };
};
