/**
 * K94 / #2752 — Engine surface thin-wrap (chrome-hydrate + lease map).
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ coalesce-in-kernel · ≠ residual-zero.
 */

import { K93_NEXT_RESIDUAL_CUT_ID } from "./k93-profile-command-thin-wrap";

export const K94_ENGINE_SURFACE_THIN_WRAP_TIP = true as const;

export const K94_CHROME_HYDRATE_KERNEL_OWNED = true as const;
export const K94_LEASE_GATE_REFUSAL_KERNEL_OWNED = true as const;

/** Coalesce / DbState / lease store host remain shell. */
export const K94_COALESCE_STAYS_SHELL = true as const;
export const K94_DB_STATE_STAYS_SHELL = true as const;

export const K94_ENGINE_SURFACE_PATH =
  "packages/libobscur/src/engine_surface.rs" as const;
export const K94_IPC_NOTE_MARKER = "ENGINE_SURFACE_THIN_WRAP_NOTE" as const;

export const K94_FROM_K93_NEXT = K93_NEXT_RESIDUAL_CUT_ID;

/** Next residual — invoke coalesce / budget policy honesty. */
export const K94_NEXT_RESIDUAL_CUT_ID = "K95" as const;
