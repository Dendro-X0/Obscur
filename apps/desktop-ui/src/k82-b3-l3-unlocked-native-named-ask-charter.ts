/**
 * K82 / #2161 — B3 L3 unlocked-native named-ask charter (design pin).
 * ≠ B3 Pass · ≠ invent Pass from L1/L2 · ≠ Tor Verified · ≠ Soft L3 invent · ≠ backend complete.
 */

import { K78_LIVE_HOME_PASS_CLAIMABLE } from "./k78-b3-live-home-named-ask-charter";
import { K81_B3_NATIVE_UNLOCK_PROVEN } from "./k81-b3-live-home-l2-soak";

/** L3 unlocked-native charter Landed — does not Land B3 Pass. */
export const K82_B3_L3_UNLOCKED_NATIVE_NAMED_ASK_CHARTER_LANDED = true as const;

/** Reaffirm: Pass still refuse until operator soak satisfies G1–G5 with G4 true. */
export const K82_LIVE_HOME_PASS_CLAIMABLE = K78_LIVE_HOME_PASS_CLAIMABLE;

/** Freeze B3 Pass still open. */
export const K82_FREEZE_B3_PASS_LANDED = false as const;

/** G4 still false until operator unlocked-native soak. */
export const K82_B3_NATIVE_UNLOCK_PROVEN = K81_B3_NATIVE_UNLOCK_PROVEN;

export const K82_B3_L3_EXIT_GATES = [
  "G1_send",
  "G2_persist_inbound",
  "G3_home_list",
  "G4_native_unlock",
  "G5_soak_artifact",
] as const;

/** Owners that must evidence L3 unlock + remaster home (not PWA lab residual). */
export const K82_B3_L3_REMASTER_EVIDENCE_PATHS = [
  "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx",
  "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts",
  "apps/desktop-ui/src/private-trust/b3-live-home-l2-soak.ts",
  "apps/desktop-ui/src/auth/AuthDoor.tsx",
  "apps/desktop-ui/src/auth/auth-door-session.ts",
] as const;

/**
 * After L3 charter: next = operator unlocked-native soak (may Land Pass).
 * ≠ invent Pass · ≠ resume open-ended U-band as sole NEXT.
 */
export const K82_NEXT_FREEZE_ROW_ID = "B3-L3-OPERATOR-SOAK" as const;
