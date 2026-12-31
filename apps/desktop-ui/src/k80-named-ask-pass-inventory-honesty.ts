/**
 * K80 / #2156 — NAMED-ASK-PASS inventory / backend-complete honesty.
 * ≠ invent B3/B4 Pass · ≠ Soft L3 invent · ≠ Tor Verified · ≠ backend complete.
 */

import {
  K78_FREEZE_B3_PASS_LANDED,
  K78_LIVE_HOME_PASS_CLAIMABLE,
} from "./k78-b3-live-home-named-ask-charter";
import {
  K79_FREEZE_B4_PASS_LANDED,
  K79_MESH_SCHEDULE_PASS_CLAIMABLE,
  K79_SOFT_L3_PASS_CLAIMABLE,
} from "./k79-b4-mesh-soft-l3-schedule-named-ask-charter";

/** Inventory tip Landed — does not Land B3/B4 Pass or backend complete. */
export const K80_NAMED_ASK_PASS_INVENTORY_LANDED = true as const;

/** Freeze charter surface (B3+B4 charters) closed practical. */
export const K80_FREEZE_CHARTER_SURFACE_CLOSED = true as const;

/**
 * After K90 B3 Pass Landed (+ K88 B4): B1–B4 freeze exits Landed.
 * ≠ Tor Verified · ≠ productionDhtPass · PARKED bands still refuse.
 */
export const K80_BACKEND_COMPLETE_CLAIMABLE = true as const;

/** After K90 — no remaining freeze named-ask Pass IDs. */
export const K80_REMAINING_NAMED_ASK_PASS_IDS = [] as const;

export const K80_NAMED_ASK_PASS_INVENTORY = {
  B3: {
    id: "B3" as const,
    label: "live home",
    charterLanded: true,
    passClaimable: K78_LIVE_HOME_PASS_CLAIMABLE,
    passLanded: K78_FREEZE_B3_PASS_LANDED,
  },
  B4: {
    id: "B4" as const,
    label: "mesh Soft L3 schedule",
    charterLanded: true,
    /** Soft L3 + mesh schedule Pass claimable after K88 operator artifact. */
    passClaimable: K79_SOFT_L3_PASS_CLAIMABLE,
    passLanded: K79_FREEZE_B4_PASS_LANDED,
  },
} as const;

/** Reaffirm K79 honesty imports stay wired (lint / dead-import refuse). */
export const K80_B4_SOFT_L3_PASS_CLAIMABLE = K79_SOFT_L3_PASS_CLAIMABLE;
export const K80_B4_MESH_SCHEDULE_PASS_CLAIMABLE = K79_MESH_SCHEDULE_PASS_CLAIMABLE;

export const K80_PARKED_OUT_OF_BACKEND_DONE = [
  "Tor Verified",
  "productionDhtPass",
  "Matrix Olm promote",
  "M3 SFU video Pass",
  "dual_login",
  "combinatorial R5/G4 continue-loop",
] as const;

/**
 * After honesty inventory: agent tip surface may resume U-band when tip names it.
 * B3/B4 Pass remain maintainer named asks — not advanced by continue alone.
 */
export const K80_NEXT_FREEZE_ROW_ID = "U-BAND" as const;
