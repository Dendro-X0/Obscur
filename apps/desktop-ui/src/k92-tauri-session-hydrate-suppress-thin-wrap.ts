/**
 * K92 / #2750 — Tauri session hydrate-suppress thin-wrap (R1).
 * ≠ invent Tor Verified · ≠ keychain-in-kernel · ≠ Keys map migrate · ≠ Soft L3 invent.
 */

import { K91_NEXT_RESIDUAL_CUT_ID } from "./k91-post-backend-complete-rust-residual-honesty";

/** Thin-wrap tip Landed. */
export const K92_TAURI_SESSION_HYDRATE_SUPPRESS_THIN_WRAP_TIP = true as const;

/** R1 residual addressed this tip. */
export const K92_R1_HYDRATE_SUPPRESS_KERNEL_OWNED = true as const;

/** OS keychain + nostr Keys remain shell — honesty pin. */
export const K92_OS_KEYCHAIN_STAYS_SHELL = true as const;
export const K92_NOSTR_KEYS_MAP_STAYS_SHELL = true as const;

export const K92_HYDRATE_SUPPRESS_STORE_PATH =
  "packages/libobscur/src/auth/hydrate_suppress.rs" as const;

export const K92_AUTH_SESSION_LEASE_NOTE_MARKER = "HydrateSuppressStore (K92)" as const;

/** Parent tip named this cut. */
export const K92_FROM_K91_NEXT = K91_NEXT_RESIDUAL_CUT_ID;

/** Next residual after R1 — profile command thin-wrap. */
export const K92_NEXT_RESIDUAL_CUT_ID = "K93" as const;
