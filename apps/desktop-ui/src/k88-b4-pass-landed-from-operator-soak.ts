/**
 * K88 / #2168 — B4 Pass Landed from k87 mesh_dual_device operator soak.
 * ≠ invent B3 Pass · ≠ Tor Verified · ≠ claim backend complete.
 */

import {
  K79_FREEZE_B4_PASS_LANDED,
  K79_MESH_SCHEDULE_PASS_CLAIMABLE,
  K79_SOFT_L3_PASS_CLAIMABLE,
} from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import { K78_LIVE_HOME_PASS_CLAIMABLE } from "./k78-b3-live-home-named-ask-charter";

/** B4 Pass Landed tip. */
export const K88_B4_PASS_LANDED_TIP = true as const;

export const K88_FREEZE_B4_PASS_LANDED = K79_FREEZE_B4_PASS_LANDED;
export const K88_SOFT_L3_PASS_CLAIMABLE = K79_SOFT_L3_PASS_CLAIMABLE;
export const K88_MESH_SCHEDULE_PASS_CLAIMABLE = K79_MESH_SCHEDULE_PASS_CLAIMABLE;

/** Backend complete still refuse until B3 Pass also Lands. */
export const K88_BACKEND_COMPLETE_CLAIMABLE = K80_BACKEND_COMPLETE_CLAIMABLE;

/** B3 still open. */
export const K88_B3_PASS_CLAIMABLE = K78_LIVE_HOME_PASS_CLAIMABLE;

export const K88_B4_PASS_ARTIFACT_JSON_PATH =
  "docs/handoffs/k87-operator-pass-soak-latest.json" as const;

/** Remaining freeze Pass ask after B4 Landed. */
export const K88_NEXT_FREEZE_ROW_ID = "B3-OPERATOR-PASS" as const;

export const K88_REMAINING_NAMED_ASK_PASS_IDS = ["B3"] as const;
