/**
 * K95 / #2753 — Engine coalesce policy thin-wrap.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ pressure-in-kernel · ≠ residual-zero.
 */

import { K94_NEXT_RESIDUAL_CUT_ID } from "./k94-engine-surface-thin-wrap";

export const K95_ENGINE_COALESCE_POLICY_THIN_WRAP_TIP = true as const;

export const K95_HOT_READ_POLICY_KERNEL_OWNED = true as const;
export const K95_BUDGET_POLICY_KERNEL_OWNED = true as const;
export const K95_CACHE_KEY_POLICY_KERNEL_OWNED = true as const;

/** Mutex caches · Instant windows · invoke_pressure remain shell. */
export const K95_MUTEX_CACHE_STAYS_SHELL = true as const;
export const K95_INVOKE_PRESSURE_STAYS_SHELL = true as const;

export const K95_ENGINE_COALESCE_PATH =
  "packages/libobscur/src/engine_coalesce.rs" as const;
export const K95_IPC_NOTE_MARKER = "ENGINE_COALESCE_POLICY_NOTE" as const;

export const K95_FROM_K94_NEXT = K94_NEXT_RESIDUAL_CUT_ID;

/** Next residual — invoke_pressure journal / ceiling honesty. */
export const K95_NEXT_RESIDUAL_CUT_ID = "K96" as const;
