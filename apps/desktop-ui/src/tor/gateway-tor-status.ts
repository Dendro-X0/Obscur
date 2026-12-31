/**
 * R6d2 — Tor gateway /v1/tor/status probe (HTTP).
 * Ready requires bootstrapReady · ≠ Tor Verified · no SOCKS invent.
 */

import type { TorRuntimePhase } from "./tor-honesty";

export const DEFAULT_TOR_GATEWAY_BASE_URL = "http://127.0.0.1:17950";

export type GatewayTorStatusJson = Readonly<{
  state?: string;
  bootstrapReady?: boolean;
  bootstrap_ready?: boolean;
  socks?: string;
  detail?: string;
}>;

export type GatewayTorProbeResult = Readonly<{
  ok: boolean;
  phase: TorRuntimePhase;
  socks?: string;
  detail?: string;
  reasonCode?: "unreachable" | "bad_response";
}>;

export const resolveTorGatewayBaseUrl = (envValue?: string | null): string => {
  const raw = (envValue ?? "").trim().replace(/\/$/, "");
  return raw || DEFAULT_TOR_GATEWAY_BASE_URL;
};

export const mapGatewayTorStatusJson = (body: GatewayTorStatusJson): GatewayTorProbeResult => {
  const bootstrapReady = body.bootstrapReady === true || body.bootstrap_ready === true;
  const state = (body.state ?? "").trim().toLowerCase();
  const socks = typeof body.socks === "string" ? body.socks : undefined;
  const detail = typeof body.detail === "string" ? body.detail : undefined;

  if (state === "ready" && bootstrapReady) {
    return { ok: true, phase: "ready", socks, detail };
  }
  if (state === "ready") {
    return { ok: true, phase: "starting", socks, detail: detail ?? "bootstrap not ready" };
  }
  if (state === "starting") {
    return { ok: true, phase: "starting", socks, detail };
  }
  if (state === "error") {
    return { ok: true, phase: "error", socks, detail };
  }
  if (state === "stopped") {
    return { ok: true, phase: "stopped", socks, detail };
  }
  return {
    ok: false,
    phase: "unavailable",
    socks,
    detail: detail ?? `unknown gateway state: ${state || "(empty)"}`,
    reasonCode: "bad_response",
  };
};

export const probeTorGatewayStatus = async (params?: Readonly<{
  baseUrl?: string;
  fetchImpl?: typeof fetch;
}>): Promise<GatewayTorProbeResult> => {
  const baseUrl = resolveTorGatewayBaseUrl(params?.baseUrl);
  const fetchImpl = params?.fetchImpl ?? fetch;
  try {
    const response = await fetchImpl(`${baseUrl}/v1/tor/status`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      return {
        ok: false,
        phase: "unavailable",
        detail: `HTTP ${response.status}`,
        reasonCode: "unreachable",
      };
    }
    const body = await response.json() as GatewayTorStatusJson;
    return mapGatewayTorStatusJson(body);
  } catch (error) {
    return {
      ok: false,
      phase: "unavailable",
      detail: error instanceof Error ? error.message : "gateway unreachable",
      reasonCode: "unreachable",
    };
  }
};
