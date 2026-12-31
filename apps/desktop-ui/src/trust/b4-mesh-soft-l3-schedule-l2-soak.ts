/**
 * K84 / #2163 — B4 mesh Soft L3 schedule L2 soak harness.
 * LabReadiness G1–G3 · G4 mesh dual-device false · ≠ Soft L3 invent · ≠ B4 Pass · ≠ Tor Verified.
 */
// @ts-nocheck — Node soak harness; excluded from Vite browser graph.

import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  K79_B4_PWA_LAB_RESIDUAL_PATHS,
  K79_B4_REMASTER_EVIDENCE_PATHS,
} from "../k79-b4-mesh-soft-l3-schedule-named-ask-charter";
import {
  softL3ContactMarketingClaimable,
  softL3DualDeviceMeshL2Met,
  softL3FixedMarketingClaimable,
} from "./soft-l3-dual-device-l2";
import { runSoftL3DualDeviceL2Local } from "./soft-l3-dual-device-l2-local";
import {
  evaluateSoftL3FixedReadiness,
  remasterSoftL3FixedReadinessInput,
} from "./soft-l3-fixed-readiness";

export type B4MeshSoftL3ScheduleL2Matrix = {
  g1ScopeFreezeOk: boolean;
  g2KernelCallableOk: boolean;
  g3SoftL3ScheduleFaceOk: boolean;
  g4DualDeviceMeshL2: false;
  g5ArtifactRetained: boolean;
  honestyNotB4Pass: true;
  honestyNotSoftL3Invent: true;
};

export type B4MeshSoftL3ScheduleL2SoakResult = Readonly<{
  ok: boolean;
  classification: "LabReadiness" | "Blocked";
  labReadinessOk: boolean;
  /** Hard refuse: local Soft L3 L2 ≠ B4 / Soft L3 Pass. */
  b4PassClaimable: false;
  softL3PassClaimable: false;
  meshSchedulePassClaimable: false;
  matrix: B4MeshSoftL3ScheduleL2Matrix;
  detail: string;
  localSoftL3ContactL2Pass: boolean;
}>;

export type B4MeshSoftL3ScheduleL2SoakParams = Readonly<{
  repoRoot: string;
  artifactRetained?: boolean;
}>;

const KERNEL_CALLABLE_EVIDENCE = [
  "apps/desktop/src-tauri/src/mesh/registry.rs",
  "packages/obscur-conduit-mesh/src/classify-mesh-readiness.ts",
] as const;

const SCHEDULE_FACE_EVIDENCE = [
  "apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx",
  "apps/desktop-ui/src/trust/SoftL3ContactReadinessPanel.tsx",
  "apps/desktop-ui/src/trust/soft-l3-dual-device-l2-local.ts",
] as const;

export const runB4MeshSoftL3ScheduleL2Soak = async (
  params: B4MeshSoftL3ScheduleL2SoakParams,
): Promise<B4MeshSoftL3ScheduleL2SoakResult> => {
  const root = params.repoRoot;
  const allExist = (rels: ReadonlyArray<string>) => (
    rels.every((rel) => existsSync(join(root, rel)))
  );

  const g1ScopeFreezeOk = (
    allExist(K79_B4_REMASTER_EVIDENCE_PATHS)
    && allExist(K79_B4_PWA_LAB_RESIDUAL_PATHS)
  );
  const g2KernelCallableOk = allExist(KERNEL_CALLABLE_EVIDENCE);
  const facePathsOk = allExist(SCHEDULE_FACE_EVIDENCE);

  const local = await runSoftL3DualDeviceL2Local();
  const localArtifact = {
    verdict: "LocalPass" as const,
    localPeerDemoteL2Pass: local.localPeerDemoteL2Pass,
    localSoftL3ContactL2Pass: local.localSoftL3ContactL2Pass,
    dualDeviceSoftL3L2Pass: false as const,
    softL3ContactDualDeviceL2Pass: false as const,
    softL3FixedClaimable: false as const,
    softL3ContactClaimable: false as const,
  };

  const readiness = evaluateSoftL3FixedReadiness(remasterSoftL3FixedReadinessInput({
    hasCrmSticky: true,
    hasPeerDemoteNotify: local.matrix.leaveNotifiesPeerDemote,
    hasPendingReconnect: local.matrix.reconnectPendingOnPeer,
    dualDeviceSoftL3L2Pass: false,
  }));

  const g3SoftL3ScheduleFaceOk = (
    facePathsOk
    && local.ok
    && local.localSoftL3ContactL2Pass
    && readiness.fixedClaimable === false
    && softL3DualDeviceMeshL2Met(localArtifact) === false
    && softL3FixedMarketingClaimable(localArtifact) === false
    && softL3ContactMarketingClaimable(localArtifact) === false
  );

  const matrix: B4MeshSoftL3ScheduleL2Matrix = {
    g1ScopeFreezeOk,
    g2KernelCallableOk,
    g3SoftL3ScheduleFaceOk,
    g4DualDeviceMeshL2: false,
    g5ArtifactRetained: Boolean(params.artifactRetained),
    honestyNotB4Pass: true,
    honestyNotSoftL3Invent: true,
  };

  const labReadinessOk = (
    matrix.g1ScopeFreezeOk
    && matrix.g2KernelCallableOk
    && matrix.g3SoftL3ScheduleFaceOk
    && matrix.g4DualDeviceMeshL2 === false
    && matrix.honestyNotB4Pass
    && matrix.honestyNotSoftL3Invent
  );

  return {
    ok: labReadinessOk,
    classification: labReadinessOk ? "LabReadiness" : "Blocked",
    labReadinessOk,
    b4PassClaimable: false,
    softL3PassClaimable: false,
    meshSchedulePassClaimable: false,
    matrix,
    localSoftL3ContactL2Pass: local.localSoftL3ContactL2Pass,
    detail: labReadinessOk
      ? "B4 L2 LabReadiness — scope+kernel+Soft L3 schedule face · G4 mesh dual-device owed · ≠ Soft L3/B4 Pass"
      : "B4 L2 incomplete — LabReadiness not met · ≠ invent Soft L3 / B4 Pass",
  };
};
