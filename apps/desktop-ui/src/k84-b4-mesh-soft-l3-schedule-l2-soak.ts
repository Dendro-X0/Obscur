/**
 * K84 / #2163 — B4 mesh Soft L3 schedule L2 soak harness pin.
 * ≠ Soft L3 invent · ≠ Soft L3 Pass · ≠ B4 Pass · ≠ Tor Verified · ≠ backend complete.
 */

import {
  K79_FREEZE_B4_PASS_LANDED,
  K79_MESH_SCHEDULE_PASS_CLAIMABLE,
  K79_SOFT_L3_PASS_CLAIMABLE,
} from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";

/** B4 L2 harness tip Landed — does not Land B4 / Soft L3 Pass. */
export const K84_B4_MESH_SOFT_L3_L2_HARNESS_LANDED = true as const;

export const K84_SOFT_L3_PASS_CLAIMABLE = K79_SOFT_L3_PASS_CLAIMABLE;
export const K84_MESH_SCHEDULE_PASS_CLAIMABLE = K79_MESH_SCHEDULE_PASS_CLAIMABLE;
export const K84_FREEZE_B4_PASS_LANDED = K79_FREEZE_B4_PASS_LANDED;

/** G4 mesh dual-device still owed. */
export const K84_B4_DUAL_DEVICE_MESH_L2_PROVEN = false as const;

/** L2 may prove lab readiness only. */
export const K84_B4_L2_LAB_READINESS_CLAIMABLE = true as const;

export const K84_B4_L2_SOAK_PATH =
  "apps/desktop-ui/src/trust/b4-mesh-soft-l3-schedule-l2-soak.ts" as const;

export const K84_B4_L2_ARTIFACT_JSON_PATH =
  "docs/handoffs/k84-b4-mesh-soft-l3-schedule-l2-soak-latest.json" as const;

/**
 * After B4 L2 harness: next = mesh dual-device named ask / operator soak.
 * ≠ invent Soft L3 Pass · ≠ invent B4 Pass from LabReadiness.
 */
export const K84_NEXT_FREEZE_ROW_ID = "B4-MESH-NAMED-ASK" as const;
