/**
 * R6d2 / R6e / R6n — Tor ports with Tauri status probe (prefer) + HTTP fallback + bridges push.
 * Preference/bridges from Settings residue · probe on refresh · ≠ Tor Verified.
 */

import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "../settings/vite-settings-residue";
import {
  probeTorGatewayStatus,
  resolveTorGatewayBaseUrl,
  type GatewayTorProbeResult,
} from "./gateway-tor-status";
import type { TorPorts, TorStatusSnapshot } from "./ports";
import {
  describeTorHonesty,
  type TorPreference,
  type TorRuntimePhase,
} from "./tor-honesty";
import {
  EMPTY_TOR_BRIDGES,
  parseTorBridgesConfig,
  type TorBridgesConfig,
} from "./tor-bridges";
import { probeTorStatusViaTauri } from "./tauri-tor-status";

const memoryPreference = new Map<string, TorPreference>();
const memoryBridges = new Map<string, TorBridgesConfig>();

const readPreference = (profileId: string): TorPreference => {
  const mem = memoryPreference.get(profileId);
  if (mem) {
    return mem;
  }
  const residue = readViteSettingsResidue(profileId);
  return residue.uiSettings.enableTor === true ? "on" : "off";
};

const writePreference = (profileId: string, preference: TorPreference): void => {
  memoryPreference.set(profileId, preference);
  const residue = readViteSettingsResidue(profileId);
  writeViteSettingsResidue(profileId, {
    ...residue,
    uiSettings: {
      ...residue.uiSettings,
      enableTor: preference === "on",
    },
  });
};

const readBridges = (profileId: string): TorBridgesConfig => {
  const mem = memoryBridges.get(profileId);
  if (mem) {
    return mem;
  }
  const residue = readViteSettingsResidue(profileId);
  return parseTorBridgesConfig(residue.uiSettings.torBridges);
};

const writeBridgesLocal = (profileId: string, config: TorBridgesConfig): TorBridgesConfig => {
  const next: TorBridgesConfig = {
    useBridges: config.useBridges === true,
    lines: [...config.lines],
    source:
      config.source === "snowflake"
        ? "snowflake"
        : config.source === "obfs4"
          ? "obfs4"
          : config.source === "tb_import"
            ? "tb_import"
            : "custom",
  };
  memoryBridges.set(profileId, next);
  const residue = readViteSettingsResidue(profileId);
  writeViteSettingsResidue(profileId, {
    ...residue,
    uiSettings: {
      ...residue.uiSettings,
      torBridges: {
        useBridges: next.useBridges,
        lines: [...next.lines],
        source: next.source,
      },
    },
  });
  return next;
};

export type CreateGatewayTorPortsParams = Readonly<{
  profileId: string;
  gatewayBaseUrl?: string;
  fetchImpl?: typeof fetch;
  /** Inject Tauri probe (tests) · omit for resolveTauriInvoke + HTTP fallback. */
  probeStatus?: () => Promise<GatewayTorProbeResult>;
}>;

export const createGatewayTorPorts = (
  params: CreateGatewayTorPortsParams,
): TorPorts => {
  let lastPhase: TorRuntimePhase = "unavailable";
  let lastSocks: string | undefined;
  let lastDetail: string | undefined;

  const snapshot = (preference: TorPreference): TorStatusSnapshot => {
    const phase = preference === "off" ? "stopped" : lastPhase;
    const honesty = describeTorHonesty({ preference, phase });
    return {
      preference,
      phase,
      honesty,
      socks: preference === "on" ? lastSocks : undefined,
      detail: lastDetail ?? honesty.detail,
    };
  };

  const defaultProbe = async (): Promise<GatewayTorProbeResult> => {
    const viaTauri = await probeTorStatusViaTauri();
    if (viaTauri) {
      return viaTauri;
    }
    return probeTorGatewayStatus({
      baseUrl: resolveTorGatewayBaseUrl(params.gatewayBaseUrl),
      fetchImpl: params.fetchImpl,
    });
  };

  const refresh = async (): Promise<TorStatusSnapshot> => {
    const preference = readPreference(params.profileId);
    if (preference === "off") {
      lastPhase = "stopped";
      lastSocks = undefined;
      lastDetail = undefined;
      return snapshot(preference);
    }
    const probed = await (params.probeStatus ?? defaultProbe)();
    lastPhase = probed.phase;
    lastSocks = probed.socks;
    lastDetail = probed.detail;
    return snapshot(preference);
  };

  const pushBridgesToGateway = async (config: TorBridgesConfig): Promise<void> => {
    const fetchImpl = params.fetchImpl ?? fetch;
    const base = resolveTorGatewayBaseUrl(params.gatewayBaseUrl);
    try {
      await fetchImpl(`${base}/v1/tor/bridges`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          useBridges: config.useBridges,
          lines: [...config.lines],
        }),
      });
    } catch {
      // Best-effort — residue still owns L1 store · ≠ Tor Verified.
    }
  };

  return {
    getPreference: () => readPreference(params.profileId),
    setPreference: (preference) => {
      writePreference(params.profileId, preference);
      if (preference === "off") {
        lastPhase = "stopped";
        lastSocks = undefined;
        lastDetail = undefined;
      } else if (lastPhase === "stopped") {
        lastPhase = "unavailable";
      }
      return snapshot(preference);
    },
    getStatus: () => snapshot(readPreference(params.profileId)),
    refreshStatus: refresh,
    getBridges: () => readBridges(params.profileId),
    setBridges: (config) => {
      const next = writeBridgesLocal(params.profileId, config ?? EMPTY_TOR_BRIDGES);
      void pushBridgesToGateway(next);
      return next;
    },
  };
};
