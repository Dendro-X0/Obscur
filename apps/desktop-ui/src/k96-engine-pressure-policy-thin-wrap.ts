/**
 * K96 / #2754 — Engine pressure policy thin-wrap.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ FS-in-kernel · ≠ residual-zero.
 */

import { K95_NEXT_RESIDUAL_CUT_ID } from "./k95-engine-coalesce-policy-thin-wrap";

export const K96_ENGINE_PRESSURE_POLICY_THIN_WRAP_TIP = true as const;

export const K96_FLUSH_POLICY_KERNEL_OWNED = true as const;
export const K96_REPORT_POLICY_KERNEL_OWNED = true as const;
export const K96_RANK_TOP_POLICY_KERNEL_OWNED = true as const;

/** Mutex/Atomic · FS journal · println · wrap handler remain shell. */
export const K96_FS_JOURNAL_STAYS_SHELL = true as const;
export const K96_WRAP_HANDLER_STAYS_SHELL = true as const;

export const K96_ENGINE_PRESSURE_PATH =
  "packages/libobscur/src/engine_pressure.rs" as const;
export const K96_IPC_NOTE_MARKER = "ENGINE_PRESSURE_POLICY_NOTE" as const;

export const K96_FROM_K95_NEXT = K95_NEXT_RESIDUAL_CUT_ID;

/**
 * Next residual — perf_plane label/stubs flag honesty, or close R1-class thin-wrap band.
 */
export const K96_NEXT_RESIDUAL_CUT_ID = "K97" as const;
