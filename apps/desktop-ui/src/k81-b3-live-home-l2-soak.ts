/**
 * K81 / #2160 — B3 live home L2 soak harness pin.
 * ≠ B3 Pass · ≠ Tor Verified · ≠ Soft L3 invent · ≠ backend complete.
 */

import { K78_LIVE_HOME_PASS_CLAIMABLE } from "./k78-b3-live-home-named-ask-charter";

/** L2 harness tip Landed — does not Land B3 Pass. */
export const K81_B3_LIVE_HOME_L2_HARNESS_LANDED = true as const;

/** Reaffirm charter honesty. */
export const K81_LIVE_HOME_PASS_CLAIMABLE = K78_LIVE_HOME_PASS_CLAIMABLE;

/** L2 may prove lab readiness only. */
export const K81_B3_L2_LAB_READINESS_CLAIMABLE = true as const;

/** G4 still owed for Pass. */
export const K81_B3_NATIVE_UNLOCK_PROVEN = false as const;

export const K81_B3_L2_SOAK_PATH =
  "apps/desktop-ui/src/private-trust/b3-live-home-l2-soak.ts" as const;

/**
 * Next after L2 harness: unlocked-native L3 named ask (maintainer/operator).
 * ≠ invent Pass · ≠ resume open-ended U-band as sole NEXT.
 */
export const K81_NEXT_FREEZE_ROW_ID = "B3-L3-NAMED-ASK" as const;
