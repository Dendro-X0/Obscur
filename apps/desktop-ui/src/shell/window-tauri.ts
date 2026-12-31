/**
 * Thin Tauri window invoke helpers for remaster chrome.
 * N1S2 — coalesce minimize + debounce is_maximized.
 * N1S3 — maximize/unmaximize shared in-flight · probe cache on success.
 * ≠ invent N1 Pass · Soft L3 not claimed.
 */

import { BUDGET_WINDOW_IS_MAXIMIZED_DEBOUNCE_MS } from "../n1-ipc-budgets";

type TauriInvoke = <T>(cmd: string, args?: Record<string, unknown>) => Promise<T>;

export const resolveTauriInvoke = (): TauriInvoke | null => {
  if (typeof window === "undefined") {
    return null;
  }
  const w = window as Window & {
    __TAURI_INTERNALS__?: { invoke?: TauriInvoke };
    __TAURI__?: { core?: { invoke?: TauriInvoke } };
  };
  const invoke = w.__TAURI_INTERNALS__?.invoke ?? w.__TAURI__?.core?.invoke;
  return typeof invoke === "function" ? invoke : null;
};

export const isDesktopUiTauriShell = (): boolean => resolveTauriInvoke() !== null;

/** N1S2 — resize coalescing window for `window_is_maximized`. */
export const WINDOW_IS_MAXIMIZED_DEBOUNCE_MS = BUDGET_WINDOW_IS_MAXIMIZED_DEBOUNCE_MS;

let minimizeInFlight: Promise<void> | null = null;
/** N1S3 — shared slot for maximize + unmaximize (mutually exclusive chrome actions). */
let maximizeActionInFlight: Promise<void> | null = null;
let maximizeProbeInFlight: Promise<boolean> | null = null;
let maximizeProbeCached = false;
let maximizeProbeCooldownUntilMs = 0;

/** Test helper — reset N1S2/N1S3 window IPC coalesce state. */
export const clearWindowTauriCoalesceForTests = (): void => {
  minimizeInFlight = null;
  maximizeActionInFlight = null;
  maximizeProbeInFlight = null;
  maximizeProbeCached = false;
  maximizeProbeCooldownUntilMs = 0;
};

const resolveInvokeParam = (params?: Readonly<{
  invoke?: TauriInvoke | null;
}>): TauriInvoke | null => (
  params && "invoke" in params
    ? params.invoke ?? null
    : resolveTauriInvoke()
);

const noteMaximizeProbeAfterAction = (maximized: boolean, nowMs?: number): void => {
  maximizeProbeCached = maximized;
  maximizeProbeCooldownUntilMs = (nowMs ?? Date.now()) + WINDOW_IS_MAXIMIZED_DEBOUNCE_MS;
};

export const windowMinimize = async (params?: Readonly<{
  invoke?: TauriInvoke | null;
}>): Promise<void> => {
  if (minimizeInFlight) {
    return minimizeInFlight;
  }
  const invoke = resolveInvokeParam(params);
  if (!invoke) {
    return;
  }
  minimizeInFlight = (async () => {
    try {
      await invoke("window_minimize");
    } finally {
      minimizeInFlight = null;
    }
  })();
  await minimizeInFlight;
};

/** Returns post-action maximized cache (honest when coalesced onto a sibling action). */
export const windowMaximize = async (params?: Readonly<{
  invoke?: TauriInvoke | null;
  nowMs?: number;
}>): Promise<boolean> => {
  if (maximizeActionInFlight) {
    await maximizeActionInFlight;
    return maximizeProbeCached;
  }
  const invoke = resolveInvokeParam(params);
  if (!invoke) {
    return maximizeProbeCached;
  }
  maximizeActionInFlight = (async () => {
    try {
      await invoke("window_maximize");
      noteMaximizeProbeAfterAction(true, params?.nowMs);
    } finally {
      maximizeActionInFlight = null;
    }
  })();
  await maximizeActionInFlight;
  return maximizeProbeCached;
};

/** Returns post-action maximized cache (honest when coalesced onto a sibling action). */
export const windowUnmaximize = async (params?: Readonly<{
  invoke?: TauriInvoke | null;
  nowMs?: number;
}>): Promise<boolean> => {
  if (maximizeActionInFlight) {
    await maximizeActionInFlight;
    return maximizeProbeCached;
  }
  const invoke = resolveInvokeParam(params);
  if (!invoke) {
    return maximizeProbeCached;
  }
  maximizeActionInFlight = (async () => {
    try {
      await invoke("window_unmaximize");
      noteMaximizeProbeAfterAction(false, params?.nowMs);
    } finally {
      maximizeActionInFlight = null;
    }
  })();
  await maximizeActionInFlight;
  return maximizeProbeCached;
};

export const windowClose = async (): Promise<void> => {
  await resolveTauriInvoke()?.("window_close");
};

/** Reveal current webview — secondary profile windows start `visible(false)`. */
export const windowRevealCurrent = async (params?: Readonly<{
  invoke?: TauriInvoke | null;
}>): Promise<void> => {
  const invoke = resolveInvokeParam(params);
  if (!invoke) {
    return;
  }
  await invoke("window_reveal_current");
};

/**
 * Probe maximized state.
 * Default: coalesce in-flight + 250ms cooldown (resize storm).
 * `forceFresh: true` for titlebar double-click toggle.
 */
export const windowIsMaximized = async (params?: Readonly<{
  forceFresh?: boolean;
  nowMs?: number;
  invoke?: TauriInvoke | null;
}>): Promise<boolean> => {
  const now = params?.nowMs ?? Date.now();
  const forceFresh = params?.forceFresh === true;

  if (!forceFresh) {
    if (maximizeProbeInFlight) {
      return maximizeProbeInFlight;
    }
    if (now < maximizeProbeCooldownUntilMs) {
      return maximizeProbeCached;
    }
  }

  const invoke = params && "invoke" in (params ?? {})
    ? params.invoke ?? null
    : resolveTauriInvoke();
  if (!invoke) {
    return false;
  }

  let probe!: Promise<boolean>;
  probe = (async (): Promise<boolean> => {
    try {
      const value = await invoke<boolean>("window_is_maximized");
      maximizeProbeCached = value;
      return value;
    } catch {
      return maximizeProbeCached;
    } finally {
      if (maximizeProbeInFlight === probe) {
        maximizeProbeInFlight = null;
      }
      maximizeProbeCooldownUntilMs = (params?.nowMs ?? Date.now()) + WINDOW_IS_MAXIMIZED_DEBOUNCE_MS;
    }
  })();

  if (!forceFresh) {
    maximizeProbeInFlight = probe;
  }
  return probe;
};
