/**
 * K87 / #2166 — OPERATOR-PASS runbook / env-gated soak pin.
 * ≠ invent B3/B4 Pass · ≠ Soft L3 invent · ≠ Tor Verified · ≠ backend complete.
 */

import { K78_LIVE_HOME_PASS_CLAIMABLE } from "./k78-b3-live-home-named-ask-charter";
import {
  K79_MESH_SCHEDULE_PASS_CLAIMABLE,
  K79_SOFT_L3_PASS_CLAIMABLE,
} from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import { K86_L1_HARNESS_SURFACE_CLOSED } from "./k86-named-ask-pass-honesty-refresh";

/** Operator runbook tip Landed — does not Land B3/B4 Pass. */
export const K87_OPERATOR_PASS_RUNBOOK_LANDED = true as const;

/** Reaffirm L1 harness surface closed. */
export const K87_L1_HARNESS_SURFACE_CLOSED = K86_L1_HARNESS_SURFACE_CLOSED;

export const K87_BACKEND_COMPLETE_CLAIMABLE = K80_BACKEND_COMPLETE_CLAIMABLE;
export const K87_B3_PASS_CLAIMABLE = K78_LIVE_HOME_PASS_CLAIMABLE;
export const K87_B4_SOFT_L3_PASS_CLAIMABLE = K79_SOFT_L3_PASS_CLAIMABLE;
export const K87_B4_MESH_SCHEDULE_PASS_CLAIMABLE = K79_MESH_SCHEDULE_PASS_CLAIMABLE;

export const K87_OPERATOR_PASS_SCRIPT_PATH =
  "scripts/k87-operator-pass-soak.mjs" as const;

export const K87_OPERATOR_PASS_ARTIFACT_JSON_PATH =
  "docs/handoffs/k87-operator-pass-soak-latest.json" as const;

export const K87_OPERATOR_PASS_ENV_GATES = [
  "OBSCUR_B3_NATIVE_UNLOCKED_ARTIFACT",
  "OBSCUR_B4_MESH_DUAL",
  "OBSCUR_SOFT_L3_DUAL_CDP",
  "OBSCUR_SOFT_L3_FIXED_NAMED_ASK",
  "OBSCUR_SOFT_L3_CONTACT_NAMED_ASK",
] as const;

/**
 * Tip surface stays OPERATOR-PASS until a Pass artifact lands.
 * U-band only when tip explicitly names chrome.
 */
export const K87_NEXT_FREEZE_ROW_ID = "OPERATOR-PASS" as const;
