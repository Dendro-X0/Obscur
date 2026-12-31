/**
 * R6l4 / R6l5 — Moat B2 client · Rdsys settings/defaults.
 * Prefer gateway meek_lite domain-front · fall back clearnet ·
 * user-initiated only · no CAPTCHA · no BridgeDB invent ·
 * ≠ Moat Pass · ≠ Tor Verified · moatClaimable true (L3 soak).
 */

import { DEFAULT_TOR_GATEWAY_BASE_URL } from "./gateway-tor-status";
import {
  normalizeBridgeLines,
  type TorBridgesConfig,
} from "./tor-bridges";

export const MOAT_RDSYS_SETTINGS_URL =
  "https://bridges.torproject.org/moat/circumvention/settings" as const;
export const MOAT_RDSYS_DEFAULTS_URL =
  "https://bridges.torproject.org/moat/circumvention/defaults" as const;

export const MOAT_RDSYS_DEFAULT_TRANSPORTS: ReadonlyArray<string> = Object.freeze([
  "obfs4",
  "snowflake",
  "webtunnel",
]);

export type MoatRdsysChannel = "meek_lite" | "clearnet";

export type MoatRdsysFetch = (
  input: string,
  init?: RequestInit,
) => Promise<Response>;

export type MoatRdsysRequestParams = Readonly<{
  transports?: ReadonlyArray<string>;
  country?: string;
  fetchImpl?: MoatRdsysFetch;
  /** Skip meek gateway attempt (tests / clearnet-only). */
  preferClearnet?: boolean;
  gatewayBaseUrl?: string;
  gatewayFetchImpl?: typeof fetch;
}>;

export type MoatRdsysBridgeResult =
  | Readonly<{
    ok: true;
    config: TorBridgesConfig;
    endpoint: "settings" | "defaults";
    channel: MoatRdsysChannel;
    country?: string;
    honesty: string;
  }>
  | Readonly<{
    ok: false;
    reason: string;
    honesty: string;
  }>;

type MoatBridgesBlock = Readonly<{
  type?: string;
  source?: string;
  bridge_strings?: unknown;
}>;

type MoatSettingsEntry = Readonly<{
  bridges?: MoatBridgesBlock;
}>;

type MoatApiResponse = Readonly<{
  settings?: unknown;
  country?: unknown;
  errors?: ReadonlyArray<Readonly<{ code?: unknown; detail?: unknown }>>;
}>;

type GatewayMoatHttpResponse = Readonly<{
  status?: number;
  bodyText?: string;
  body_text?: string;
  contentType?: string | null;
  content_type?: string | null;
  channel?: string;
}>;

const describeFail = (detail: string): string => (
  `Rdsys Moat request failed · ${detail} · use Tor Browser guide / Import from Tor Browser · `
  + "moatClaimable true · ≠ Moat Pass · ≠ Tor Verified"
);

const describeOk = (
  count: number,
  endpoint: "settings" | "defaults",
  channel: MoatRdsysChannel,
  country?: string,
): string => {
  const where = country ? ` · country ${country}` : "";
  return (
    `Rdsys Moat · ${endpoint}${where} · channel ${channel} · ${count} bridge line(s) applied to Imported · `
    + "moatClaimable true · ≠ Moat Pass · ≠ Tor Verified"
  );
};

const withChannel = (
  result: MoatRdsysBridgeResult,
  channel: MoatRdsysChannel,
): MoatRdsysBridgeResult => {
  if (!result.ok) {
    return result;
  }
  return {
    ...result,
    channel,
    honesty: describeOk(result.config.lines.length, result.endpoint, channel, result.country),
  };
};

/** Extract bridge lines from one settings entry (server strings only). */
export const bridgeStringsFromMoatEntry = (entry: unknown): string[] => {
  if (!entry || typeof entry !== "object") {
    return [];
  }
  const bridges = (entry as MoatSettingsEntry).bridges;
  if (!bridges || typeof bridges !== "object") {
    return [];
  }
  const raw = bridges.bridge_strings;
  if (!Array.isArray(raw)) {
    return [];
  }
  const joined = raw.filter((line): line is string => typeof line === "string").join("\n");
  return normalizeBridgeLines(joined);
};

/**
 * Prefer bridgedb/sourcedistributor lines over builtin when both present.
 * Never invents lines — only server bridge_strings.
 */
export const pickMoatBridgeLines = (settings: unknown): string[] => {
  if (!Array.isArray(settings) || settings.length === 0) {
    return [];
  }
  let builtinFallback: string[] = [];
  for (const entry of settings) {
    const lines = bridgeStringsFromMoatEntry(entry);
    if (lines.length === 0) {
      continue;
    }
    const source = entry && typeof entry === "object"
      ? String((entry as MoatSettingsEntry).bridges?.source ?? "")
      : "";
    if (source === "builtin") {
      if (builtinFallback.length === 0) {
        builtinFallback = lines;
      }
      continue;
    }
    return lines;
  }
  return builtinFallback;
};

export const parseMoatRdsysResponse = (
  json: unknown,
  endpoint: "settings" | "defaults",
  channel: MoatRdsysChannel = "clearnet",
): MoatRdsysBridgeResult => {
  if (!json || typeof json !== "object") {
    return {
      ok: false,
      reason: "invalid JSON",
      honesty: describeFail("invalid JSON"),
    };
  }
  const body = json as MoatApiResponse;
  if (Array.isArray(body.errors) && body.errors.length > 0) {
    const first = body.errors[0];
    const code = typeof first?.code === "number" || typeof first?.code === "string"
      ? String(first.code)
      : "?";
    const detail = typeof first?.detail === "string" ? first.detail : "API error";
    return {
      ok: false,
      reason: `${code}: ${detail}`,
      honesty: describeFail(`${code}: ${detail}`),
    };
  }
  const lines = pickMoatBridgeLines(body.settings);
  if (lines.length === 0) {
    return {
      ok: false,
      reason: "no bridge_strings",
      honesty: describeFail("no bridge lines in response"),
    };
  }
  const country = typeof body.country === "string" && body.country.trim()
    ? body.country.trim().toLowerCase()
    : undefined;
  return {
    ok: true,
    endpoint,
    channel,
    country,
    config: {
      useBridges: true,
      lines,
      source: "tb_import",
    },
    honesty: describeOk(lines.length, endpoint, channel, country),
  };
};

const headersToRecord = (
  headers: HeadersInit | undefined,
): Record<string, string> | undefined => {
  if (!headers) {
    return undefined;
  }
  const out: Record<string, string> = {};
  new Headers(headers).forEach((value, key) => {
    out[key] = value;
  });
  return Object.keys(out).length > 0 ? out : undefined;
};

/**
 * R6l5 — fetch Moat/Rdsys URLs through gateway `/v1/moat/http` (lyrebird meek_lite).
 */
export const createGatewayMoatMeekFetch = (params?: Readonly<{
  gatewayBaseUrl?: string;
  fetchImpl?: typeof fetch;
}>): MoatRdsysFetch => {
  const base = (params?.gatewayBaseUrl ?? DEFAULT_TOR_GATEWAY_BASE_URL).replace(/\/$/, "");
  const gatewayFetch = params?.fetchImpl ?? globalThis.fetch.bind(globalThis);
  return async (input, init) => {
    const method = (init?.method ?? "GET").toUpperCase();
    const bodyText = typeof init?.body === "string" ? init.body : undefined;
    const response = await gatewayFetch(`${base}/v1/moat/http`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        url: String(input),
        method,
        headers: headersToRecord(init?.headers),
        bodyText,
      }),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new Error(`meek gateway HTTP ${response.status}${detail ? `: ${detail}` : ""}`);
    }
    const payload = await response.json() as GatewayMoatHttpResponse;
    const status = typeof payload.status === "number" ? payload.status : 502;
    const text = payload.bodyText ?? payload.body_text ?? "";
    const contentType = payload.contentType ?? payload.content_type ?? "application/json";
    return new Response(text, {
      status,
      headers: {
        "Content-Type": typeof contentType === "string" ? contentType : "application/json",
        "x-obscur-moat-channel": "meek_lite",
      },
    });
  };
};

const postMoat = async (
  url: string,
  body: Record<string, unknown>,
  fetchImpl: MoatRdsysFetch,
): Promise<{ status: number; json: unknown } | { error: string }> => {
  try {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/vnd.api+json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });
    let json: unknown = null;
    try {
      json = await response.json();
    } catch {
      json = null;
    }
    return { status: response.status, json };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : String(error),
    };
  }
};

const requestViaChannel = async (
  fetchImpl: MoatRdsysFetch,
  channel: MoatRdsysChannel,
  transports: string[],
  country?: string,
): Promise<MoatRdsysBridgeResult> => {
  const body: Record<string, unknown> = { transports };
  if (country) {
    body.country = country;
  }

  const settingsHit = await postMoat(MOAT_RDSYS_SETTINGS_URL, body, fetchImpl);
  if (!("error" in settingsHit) && settingsHit.status >= 200 && settingsHit.status < 300) {
    const parsed = parseMoatRdsysResponse(settingsHit.json, "settings", channel);
    if (parsed.ok) {
      return parsed;
    }
  }

  const defaultsHit = await postMoat(MOAT_RDSYS_DEFAULTS_URL, { transports }, fetchImpl);
  if ("error" in defaultsHit) {
    const settingsErr = "error" in settingsHit ? settingsHit.error : null;
    return {
      ok: false,
      reason: defaultsHit.error,
      honesty: describeFail(settingsErr ?? defaultsHit.error),
    };
  }
  if (defaultsHit.status < 200 || defaultsHit.status >= 300) {
    return {
      ok: false,
      reason: `HTTP ${defaultsHit.status}`,
      honesty: describeFail(`defaults HTTP ${defaultsHit.status}`),
    };
  }
  return parseMoatRdsysResponse(defaultsHit.json, "defaults", channel);
};

/**
 * User-initiated Rdsys Moat · prefer meek_lite gateway · fall back clearnet.
 */
export const requestMoatRdsysBridges = async (
  params: MoatRdsysRequestParams = {},
): Promise<MoatRdsysBridgeResult> => {
  const transports = [...(params.transports ?? MOAT_RDSYS_DEFAULT_TRANSPORTS)];
  const country = params.country?.trim().toLowerCase() || undefined;

  if (params.fetchImpl) {
    return requestViaChannel(params.fetchImpl, "clearnet", transports, country);
  }

  if (!params.preferClearnet) {
    try {
      const meekFetch = createGatewayMoatMeekFetch({
        gatewayBaseUrl: params.gatewayBaseUrl,
        fetchImpl: params.gatewayFetchImpl,
      });
      const meekResult = await requestViaChannel(meekFetch, "meek_lite", transports, country);
      if (meekResult.ok) {
        return meekResult;
      }
    } catch {
      // Fall through to clearnet.
    }
  }

  const clearnetFetch = globalThis.fetch?.bind(globalThis);
  if (typeof clearnetFetch !== "function") {
    return {
      ok: false,
      reason: "fetch unavailable",
      honesty: describeFail("fetch unavailable"),
    };
  }
  return withChannel(
    await requestViaChannel(clearnetFetch, "clearnet", transports, country),
    "clearnet",
  );
};
