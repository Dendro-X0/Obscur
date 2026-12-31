/**
 * R6d1 / R6e — lab Tor ports.
 * Preference + bridges persist in Settings residue · runtime always unavailable · ≠ Tor Verified.
 */

import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "../settings/vite-settings-residue";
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

const writeBridges = (profileId: string, config: TorBridgesConfig): TorBridgesConfig => {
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

const snapshot = (preference: TorPreference, phase: TorRuntimePhase): TorStatusSnapshot => {
  const honesty = describeTorHonesty({ preference, phase });
  return {
    preference,
    phase,
    honesty,
    detail: honesty.detail,
  };
};

export const createLabTorPorts = (params: Readonly<{
  profileId: string;
}>): TorPorts => {
  const phaseFor = (preference: TorPreference): TorRuntimePhase => (
    preference === "on" ? "unavailable" : "stopped"
  );

  return {
    getPreference: () => readPreference(params.profileId),
    setPreference: (preference) => {
      writePreference(params.profileId, preference);
      return snapshot(preference, phaseFor(preference));
    },
    getStatus: () => {
      const preference = readPreference(params.profileId);
      return snapshot(preference, phaseFor(preference));
    },
    refreshStatus: async () => {
      const preference = readPreference(params.profileId);
      return snapshot(preference, phaseFor(preference));
    },
    getBridges: () => readBridges(params.profileId),
    setBridges: (config) => writeBridges(params.profileId, config ?? EMPTY_TOR_BRIDGES),
  };
};
