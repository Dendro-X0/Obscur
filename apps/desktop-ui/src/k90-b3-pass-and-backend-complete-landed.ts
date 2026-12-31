/**
 * K90 / #2170 — B3 Pass Landed + backend complete claimable.
 * ≠ Tor Verified · ≠ productionDhtPass · ≠ Olm invent.
 */

import {
  K78_FREEZE_B3_PASS_LANDED,
  K78_LIVE_HOME_PASS_CLAIMABLE,
} from "./k78-b3-live-home-named-ask-charter";
import { K79_FREEZE_B4_PASS_LANDED } from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";
import {
  K80_BACKEND_COMPLETE_CLAIMABLE,
  K80_REMAINING_NAMED_ASK_PASS_IDS,
} from "./k80-named-ask-pass-inventory-honesty";

/** B3 Pass + backend complete tip. */
export const K90_B3_PASS_AND_BACKEND_COMPLETE_TIP = true as const;

export const K90_FREEZE_B3_PASS_LANDED = K78_FREEZE_B3_PASS_LANDED;
export const K90_LIVE_HOME_PASS_CLAIMABLE = K78_LIVE_HOME_PASS_CLAIMABLE;
export const K90_FREEZE_B4_PASS_LANDED = K79_FREEZE_B4_PASS_LANDED;
export const K90_BACKEND_COMPLETE_CLAIMABLE = K80_BACKEND_COMPLETE_CLAIMABLE;

export const K90_B3_PASS_ARTIFACT_JSON_PATH =
  "docs/handoffs/b3-l3-native-pass.json" as const;

export const K90_K87_OPERATOR_ARTIFACT_JSON_PATH =
  "docs/handoffs/k87-operator-pass-soak-latest.json" as const;

export const K90_REMAINING_NAMED_ASK_PASS_IDS = K80_REMAINING_NAMED_ASK_PASS_IDS;

/** Tip surface after freeze exits — PARKED bands still refuse. */
export const K90_NEXT_FREEZE_ROW_ID = "BACKEND-COMPLETE" as const;
