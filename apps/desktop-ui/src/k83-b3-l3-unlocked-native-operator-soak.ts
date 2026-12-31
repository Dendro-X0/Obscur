/**
 * K83 / #2162 — B3 L3 unlocked-native operator soak harness pin.
 * ≠ B3 Pass invent from L1/memory · ≠ Tor Verified · ≠ Soft L3 invent · ≠ backend complete.
 */

import { K78_LIVE_HOME_PASS_CLAIMABLE } from "./k78-b3-live-home-named-ask-charter";

/** L3 operator soak harness tip Landed — does not Land B3 Pass. */
export const K83_B3_L3_OPERATOR_SOAK_HARNESS_LANDED = true as const;

/** Reaffirm charter honesty — Pass still refuse until native_unlocked + G1–G5 artifact. */
export const K83_LIVE_HOME_PASS_CLAIMABLE = K78_LIVE_HOME_PASS_CLAIMABLE;

/** Freeze B3 Pass still open. */
export const K83_FREEZE_B3_PASS_LANDED = false as const;

/** G4 not proven by this L1 harness default (memory_lab). */
export const K83_B3_NATIVE_UNLOCK_PROVEN = false as const;

export const K83_B3_L3_SOAK_PATH =
  "apps/desktop-ui/src/private-trust/b3-live-home-l3-soak.ts" as const;

export const K83_B3_L3_ARTIFACT_JSON_PATH =
  "docs/handoffs/k83-b3-l3-operator-soak-latest.json" as const;

/**
 * After L3 harness: tip surface = B4 Pass path.
 * B3 Pass remains open named ask until operator native_unlocked Pass artifact.
 */
export const K83_NEXT_FREEZE_ROW_ID = "B4" as const;
