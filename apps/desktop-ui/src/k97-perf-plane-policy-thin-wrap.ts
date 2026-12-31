/**
 * K97 / #2755 — Perf-plane policy thin-wrap.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ residual-zero · ≠ env-host-in-kernel.
 */

import { K96_NEXT_RESIDUAL_CUT_ID } from "./k96-engine-pressure-policy-thin-wrap";

export const K97_PERF_PLANE_POLICY_THIN_WRAP_TIP = true as const;

export const K97_PARSE_POLICY_KERNEL_OWNED = true as const;
export const K97_STUBS_HYDRATE_KERNEL_OWNED = true as const;
export const K97_STUBS_NETWORK_KERNEL_OWNED = true as const;

/** Env OnceLock host remains shell. */
export const K97_ENV_ONCELOCK_STAYS_SHELL = true as const;

export const K97_PERF_PLANE_PATH = "packages/libobscur/src/perf_plane.rs" as const;
export const K97_IPC_NOTE_MARKER = "PERF_PLANE_POLICY_NOTE" as const;

export const K97_FROM_K96_NEXT = K96_NEXT_RESIDUAL_CUT_ID;

/** Next — close post-K91 thin-wrap residual band honesty. */
export const K97_NEXT_RESIDUAL_CUT_ID = "K98" as const;
