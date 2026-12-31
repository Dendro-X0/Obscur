/**
 * K91 / #2749 — Post-BACKEND-COMPLETE Rust residual honesty.
 * ≠ invent Tor Verified · ≠ residual-zero · ≠ Soft L3 invent · ≠ MainShell dump.
 */

import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";
import { K90_BACKEND_COMPLETE_CLAIMABLE } from "./k90-b3-pass-and-backend-complete-landed";

/** Inventory tip Landed — does not invent Tor Verified or residual-zero. */
export const K91_POST_BACKEND_COMPLETE_RUST_RESIDUAL_HONESTY_TIP = true as const;

/** Freeze B1–B4 exits remain claimable (K90). */
export const K91_BACKEND_COMPLETE_CLAIMABLE =
  K90_BACKEND_COMPLETE_CLAIMABLE && K80_BACKEND_COMPLETE_CLAIMABLE;

/**
 * Acceleration K0–K6 + freeze B1–B4 closed practical.
 * ≠ residual-zero · ≠ Tor Verified.
 */
export const K91_RUST_KERNEL_BAND_CLOSED_PRACTICAL = true as const;

/** Remaster must keep zero `@/app/features` imports (L-NO-FEATURES / K31). */
export const K91_REMASTER_FEATURES_IMPORT_COUNT = 0 as const;

export const K91_RESIDUAL_INVENTORY = [
  {
    id: "R1" as const,
    label: "Tauri session keys + keychain hydrate thin-wrap",
    class: "thin-wrap" as const,
    nextCutId: "K92" as const,
  },
  {
    id: "R2" as const,
    label: "Tor underlay in Tauri",
    class: "parked" as const,
    nextCutId: "NAMED-ASK" as const,
  },
  {
    id: "R3" as const,
    label: "PWA features lab dual owners (W1–W5 fenced)",
    class: "lab-fence" as const,
    nextCutId: "HOLD-FENCE" as const,
  },
  {
    id: "R4" as const,
    label: "Optional B5 product ports",
    class: "named-ask" as const,
    nextCutId: "B5" as const,
  },
  {
    id: "R5" as const,
    label: "Remaster @/app/features import count",
    class: "l-no-features" as const,
    nextCutId: "HOLD-SCAN" as const,
  },
] as const;

/** First post-complete ownership cut — OS keychain stays Tauri. */
export const K91_NEXT_RESIDUAL_CUT_ID = "K92" as const;

export const K91_PARKED_OUT_OF_BAND = [
  "Tor Verified",
  "productionDhtPass",
  "Matrix Olm promote",
  "M3 SFU video Pass",
] as const;
