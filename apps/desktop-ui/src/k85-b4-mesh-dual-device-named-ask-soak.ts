/**
 * K85 / #2164 — B4 mesh dual-device named-ask / operator soak harness pin.
 * ≠ Soft L3 invent · ≠ Soft L3 Pass · ≠ B4 Pass · ≠ Tor Verified · ≠ backend complete.
 */

import {
  K79_FREEZE_B4_PASS_LANDED,
  K79_MESH_SCHEDULE_PASS_CLAIMABLE,
  K79_SOFT_L3_PASS_CLAIMABLE,
} from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";

/** B4 mesh dual-device operator harness tip Landed — does not Land B4 / Soft L3 Pass. */
export const K85_B4_MESH_DUAL_DEVICE_OPERATOR_HARNESS_LANDED = true as const;

export const K85_SOFT_L3_PASS_CLAIMABLE = K79_SOFT_L3_PASS_CLAIMABLE;
export const K85_MESH_SCHEDULE_PASS_CLAIMABLE = K79_MESH_SCHEDULE_PASS_CLAIMABLE;
export const K85_FREEZE_B4_PASS_LANDED = K79_FREEZE_B4_PASS_LANDED;

/** G4 not proven by lab_local default. */
export const K85_B4_DUAL_DEVICE_MESH_L2_PROVEN = false as const;

export const K85_B4_OPERATOR_SOAK_PATH =
  "apps/desktop-ui/src/trust/b4-mesh-dual-device-operator-soak.ts" as const;

export const K85_B4_OPERATOR_ARTIFACT_JSON_PATH =
  "docs/handoffs/k85-b4-mesh-dual-device-operator-soak-latest.json" as const;

/**
 * After B4 mesh operator harness: tip surface = remaining named-ask Passes.
 * B3+B4 Pass still open until operator soaks classify Pass.
 */
export const K85_NEXT_FREEZE_ROW_ID = "NAMED-ASK-PASS" as const;
