/**
 * R6n / N1R1 — remaster Tor status via Tauri `get_tor_status`.
 * Prefer over WebView HTTP to gateway · 15s probe cache (E18 / Slice 3i) · ≠ Tor Verified.
 */

import { BUDGET_TOR_STATUS_CACHE_TTL_MS } from "../n1-ipc-budgets";
import { resolveTauriInvoke } from "../shell/window-tauri";
import type { GatewayTorProbeResult } from "./gateway-tor-status";

export const TOR_STATUS_CMD = "get_tor_status" as const;

/** Slice 3i parity — remaster assist polls 2s; cache collapses IPC climb. */
export const TOR_STATUS_CACHE_TTL_MS = BUDGET_TOR_STATUS_CACHE_TTL_MS;

type TorStatusProbeCache = Readonly<{
  atMs: number;
  result: GatewayTorProbeResult;
}>;

let torStatusProbeCache: TorStatusProbeCache | null = null;

/** Test helper — clear N1R1 Tor probe cache. */
export const clearTorStatusProbeCacheForTests = (): void => {
  torStatusProbeCache = null;
};

export type TauriTorStatusSnapshot = Readonly<{
  state?: string;
  configured?: boolean;
  ready?: boolean;
  lifecycleReady?: boolean;
  lifecycle_ready?: boolean;
  usingExternalInstance?: boolean;
  proxyUrl?: string;
  proxy_url?: string;
  gatewayReachable?: boolean;
  gateway_reachable?: boolean;
  detail?: string | null;
  bootstrapPercent?: number | null;
  bootstrap_percent?: number | null;
}>;

type TorStatusInvoker = (cmd: string, args?: Record<string, unknown>) => Promise<unknown>;

/**
 * Map native snapshot → remaster probe phase.
 * Badge Ready requires lifecycleReady (gateway Bootstrapped 100%) · ≠ Tor Verified.
 */
export const mapTauriTorStatusSnapshot = (
  snap: TauriTorStatusSnapshot,
): GatewayTorProbeResult => {
  const lifecycleReady = snap.lifecycleReady === true || snap.lifecycle_ready === true;
  const gatewayReachable = snap.gatewayReachable === true || snap.gateway_reachable === true;
  const socks = typeof snap.proxyUrl === "string"
    ? snap.proxyUrl
    : typeof snap.proxy_url === "string"
      ? snap.proxy_url
      : undefined;
  const detail = typeof snap.detail === "string" && snap.detail.trim()
    ? snap.detail.trim()
    : undefined;
  const state = (snap.state ?? "").trim().toLowerCase();

  if (lifecycleReady) {
    return { ok: true, phase: "ready", socks, detail };
  }
  if (state === "error") {
    return { ok: true, phase: "error", socks, detail };
  }
  if (state === "starting" || state === "connected") {
    return { ok: true, phase: "starting", socks, detail };
  }
  if (!gatewayReachable) {
    return {
      ok: false,
      phase: "unavailable",
      socks,
      detail: detail ?? "tor gateway unreachable via Tauri",
      reasonCode: "unreachable",
    };
  }
  if (state === "stopped" || state === "disconnected") {
    return { ok: true, phase: "starting", socks, detail };
  }
  return {
    ok: false,
    phase: "unavailable",
    socks,
    detail: detail ?? `unknown tor state: ${state || "(empty)"}`,
    reasonCode: "bad_response",
  };
};

/** Probe via Tauri when invoke exists · else null (caller falls back to HTTP). */
export const probeTorStatusViaTauri = async (params?: Readonly<{
  invoke?: TorStatusInvoker | null;
  /** Bypass N1R1 TTL cache (rare). Default respects 15s cache. */
  forceFresh?: boolean;
  /** Injectable clock for tests. */
  nowMs?: number;
}>): Promise<GatewayTorProbeResult | null> => {
  const invoke = params?.invoke === undefined
    ? resolveTauriInvoke()
    : params.invoke;
  if (!invoke) {
    return null;
  }
  const nowMs = params?.nowMs ?? Date.now();
  if (
    !params?.forceFresh
    && torStatusProbeCache
    && (nowMs - torStatusProbeCache.atMs) < TOR_STATUS_CACHE_TTL_MS
  ) {
    return torStatusProbeCache.result;
  }
  try {
    const snap = await invoke(TOR_STATUS_CMD) as TauriTorStatusSnapshot;
    const result = mapTauriTorStatusSnapshot(snap ?? {});
    torStatusProbeCache = { atMs: nowMs, result };
    return result;
  } catch (error) {
    const result: GatewayTorProbeResult = {
      ok: false,
      phase: "unavailable",
      detail: error instanceof Error ? error.message : "get_tor_status failed",
      reasonCode: "unreachable",
    };
    torStatusProbeCache = { atMs: nowMs, result };
    return result;
  }
};
