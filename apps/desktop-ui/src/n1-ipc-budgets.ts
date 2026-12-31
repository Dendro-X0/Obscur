/**
 * N1R1 — remaster native IPC budgets (standards §4.2).
 * Complements NP1 visual budgets · ≠ invent N1/L2 Pass · ≠ Soft L3 · ≠ MainShell.
 */

export const N1R1_STAMP = "n1r1" as const;

/** Idle unlocked · 1 profile · after warm-up (exclude explicit user actions). */
export const BUDGET_ENGINE_INVOKE_PER_MIN = 30;

/** Any single eng:* method idle after warm-up. */
export const BUDGET_ENG_METHOD_PER_MIN = 10;

/** Slice 3i / E18 — remaster Tor status probe cache TTL. */
export const BUDGET_TOR_STATUS_CACHE_TTL_MS = 15_000;

/** PostMessage 0x80070718 — sustained must be 0 (L2 soak owed). */
export const BUDGET_POSTMESSAGE_SUSTAINED = 0;

/** N1L2 — full standards idle bar (OBSCUR_CDP_MAIN=0 · §7). */
export const BUDGET_N1L2_FULL_IDLE_MS = 1_200_000;

/**
 * N1L2 — get_tor_status native probe ceiling under idle UI poll.
 * 15s cache ⇒ ≤4 probes/min even if assist polls every 2s.
 */
export const BUDGET_GET_TOR_STATUS_PER_MIN = 4;

/** N1L2 — total invoke-journal rate ceiling (idle proxy). */
export const BUDGET_INVOKE_TOTAL_PER_MIN = 30;

/** N1S2 — coalesce window_is_maximized under resize storms. */
export const BUDGET_WINDOW_IS_MAXIMIZED_DEBOUNCE_MS = 250;

/**
 * N1S3 — maximize/unmaximize share one in-flight slot (1 = enabled).
 * Overlapping chrome toggles await the same promise · ≤1 invoke while busy.
 */
export const BUDGET_WINDOW_MAXIMIZE_IN_FLIGHT = 1;

export type N1IpcBudgetRow = Readonly<{
  id: string;
  signal: string;
  budget: number;
  unit: "per_min" | "ms" | "count";
  source: string;
}>;

export const N1_IPC_BUDGET_ROWS: ReadonlyArray<N1IpcBudgetRow> = [
  {
    id: "engineInvokePerMin",
    signal: "engine_invoke rate (idle unlocked, 1 profile)",
    budget: BUDGET_ENGINE_INVOKE_PER_MIN,
    unit: "per_min",
    source: "obscur-native-performance-standards §4.2",
  },
  {
    id: "engMethodPerMin",
    signal: "any single eng:* method idle",
    budget: BUDGET_ENG_METHOD_PER_MIN,
    unit: "per_min",
    source: "obscur-native-performance-standards §4.2",
  },
  {
    id: "torStatusCacheTtlMs",
    signal: "remaster get_tor_status probe cache TTL",
    budget: BUDGET_TOR_STATUS_CACHE_TTL_MS,
    unit: "ms",
    source: "E18 / Slice 3i",
  },
  {
    id: "postMessageSustained",
    signal: "PostMessage 0x80070718 sustained",
    budget: BUDGET_POSTMESSAGE_SUSTAINED,
    unit: "count",
    source: "obscur-native-performance-standards §4.2 · L2 soak",
  },
  {
    id: "n1l2FullIdleMs",
    signal: "N1L2 full idle soak duration",
    budget: BUDGET_N1L2_FULL_IDLE_MS,
    unit: "ms",
    source: "obscur-native-performance-standards §7 L2",
  },
  {
    id: "getTorStatusPerMin",
    signal: "get_tor_status rate (idle journal)",
    budget: BUDGET_GET_TOR_STATUS_PER_MIN,
    unit: "per_min",
    source: "E18 / N1L2",
  },
  {
    id: "invokeTotalPerMin",
    signal: "invoke-journal total rate (idle)",
    budget: BUDGET_INVOKE_TOTAL_PER_MIN,
    unit: "per_min",
    source: "obscur-native-performance-standards §4.2 · N1L2",
  },
  {
    id: "windowIsMaximizedDebounceMs",
    signal: "window_is_maximized coalesce window",
    budget: BUDGET_WINDOW_IS_MAXIMIZED_DEBOUNCE_MS,
    unit: "ms",
    source: "N1S2",
  },
  {
    id: "windowMaximizeInFlight",
    signal: "window_maximize/unmaximize shared in-flight coalesce",
    budget: BUDGET_WINDOW_MAXIMIZE_IN_FLIGHT,
    unit: "count",
    source: "N1S3",
  },
];
