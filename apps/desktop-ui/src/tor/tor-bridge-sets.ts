/**
 * R6e1 — Tor bridge-set registry (residue).
 * Seamless switch among Recommended · Snowflake · Imported · Custom · ≠ Tor Verified · ≠ Moat · ≠ E2.
 */

import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "../settings/vite-settings-residue";
import {
  applyObfs4Preset,
  applySnowflakePreset,
  EMPTY_TOR_BRIDGES,
  parseTorBridgesConfig,
  type TorBridgesConfig,
  type TorBridgesSource,
} from "./tor-bridges";

export type TorBridgeSetId = "recommended" | "snowflake" | "imported" | "custom";

export type TorBridgeSetRegistry = Readonly<{
  version: 1;
  activeId: TorBridgeSetId;
  sets: Readonly<Record<TorBridgeSetId, TorBridgesConfig>>;
}>;

export const TOR_BRIDGE_SET_ORDER: ReadonlyArray<TorBridgeSetId> = [
  "recommended",
  "snowflake",
  "imported",
  "custom",
];

export const TOR_BRIDGE_SET_LABELS: Readonly<Record<TorBridgeSetId, string>> = {
  recommended: "Recommended",
  snowflake: "Snowflake",
  imported: "Imported",
  custom: "Custom",
};

const emptyImported = (): TorBridgesConfig => ({
  useBridges: false,
  lines: [],
  source: "tb_import",
});

const emptyCustom = (): TorBridgesConfig => ({
  ...EMPTY_TOR_BRIDGES,
  source: "custom",
});

export const seedTorBridgeSetRegistry = (): TorBridgeSetRegistry => ({
  version: 1,
  activeId: "recommended",
  sets: {
    recommended: applyObfs4Preset(),
    snowflake: applySnowflakePreset(),
    imported: emptyImported(),
    custom: emptyCustom(),
  },
});

export const parseTorBridgeSetId = (value: unknown): TorBridgeSetId => {
  if (
    value === "recommended"
    || value === "snowflake"
    || value === "imported"
    || value === "custom"
  ) {
    return value;
  }
  return "recommended";
};

export const bridgeSetIdForConfig = (config: TorBridgesConfig): TorBridgeSetId => {
  const source = config.source;
  if (source === "obfs4") {
    return "recommended";
  }
  if (source === "snowflake") {
    return "snowflake";
  }
  if (source === "tb_import") {
    return "imported";
  }
  return "custom";
};

export const isTorBridgeSetFilled = (config: TorBridgesConfig | null | undefined): boolean => (
  Boolean(config?.useBridges && Array.isArray(config.lines) && config.lines.length > 0)
);

export const parseTorBridgeSetRegistry = (value: unknown): TorBridgeSetRegistry => {
  const seed = seedTorBridgeSetRegistry();
  if (!value || typeof value !== "object") {
    return seed;
  }
  const record = value as Record<string, unknown>;
  const rawSets = record.sets && typeof record.sets === "object"
    ? record.sets as Record<string, unknown>
    : {};
  const sets: Record<TorBridgeSetId, TorBridgesConfig> = {
    recommended: parseTorBridgesConfig(rawSets.recommended ?? seed.sets.recommended),
    snowflake: parseTorBridgesConfig(rawSets.snowflake ?? seed.sets.snowflake),
    imported: parseTorBridgesConfig(rawSets.imported ?? seed.sets.imported),
    custom: parseTorBridgesConfig(rawSets.custom ?? seed.sets.custom),
  };
  // Ensure seeded presets keep transport source tags when residue omitted lines incorrectly.
  if (!isTorBridgeSetFilled(sets.recommended) || sets.recommended.source !== "obfs4") {
    if (!isTorBridgeSetFilled(sets.recommended)) {
      sets.recommended = applyObfs4Preset();
    } else {
      sets.recommended = { ...sets.recommended, source: "obfs4" as TorBridgesSource };
    }
  }
  if (!isTorBridgeSetFilled(sets.snowflake) || sets.snowflake.source !== "snowflake") {
    if (!isTorBridgeSetFilled(sets.snowflake)) {
      sets.snowflake = applySnowflakePreset();
    } else {
      sets.snowflake = { ...sets.snowflake, source: "snowflake" as TorBridgesSource };
    }
  }
  if (!sets.imported.source) {
    sets.imported = { ...sets.imported, source: "tb_import" };
  }
  if (!sets.custom.source) {
    sets.custom = { ...sets.custom, source: "custom" };
  }
  return {
    version: 1,
    activeId: parseTorBridgeSetId(record.activeId),
    sets,
  };
};

export const readTorBridgeSetRegistry = (profileId: string): TorBridgeSetRegistry => {
  const residue = readViteSettingsResidue(profileId);
  return parseTorBridgeSetRegistry(residue.uiSettings.torBridgeSets);
};

export const writeTorBridgeSetRegistry = (
  profileId: string,
  registry: TorBridgeSetRegistry,
): TorBridgeSetRegistry => {
  const next = parseTorBridgeSetRegistry(registry);
  const residue = readViteSettingsResidue(profileId);
  writeViteSettingsResidue(profileId, {
    ...residue,
    uiSettings: {
      ...residue.uiSettings,
      torBridgeSets: {
        version: 1,
        activeId: next.activeId,
        sets: {
          recommended: {
            useBridges: next.sets.recommended.useBridges,
            lines: [...next.sets.recommended.lines],
            source: next.sets.recommended.source ?? "obfs4",
          },
          snowflake: {
            useBridges: next.sets.snowflake.useBridges,
            lines: [...next.sets.snowflake.lines],
            source: next.sets.snowflake.source ?? "snowflake",
          },
          imported: {
            useBridges: next.sets.imported.useBridges,
            lines: [...next.sets.imported.lines],
            source: next.sets.imported.source ?? "tb_import",
          },
          custom: {
            useBridges: next.sets.custom.useBridges,
            lines: [...next.sets.custom.lines],
            source: next.sets.custom.source ?? "custom",
          },
        },
      },
    },
  });
  return next;
};

export const upsertTorBridgeSet = (
  profileId: string,
  config: TorBridgesConfig,
  slotId?: TorBridgeSetId,
): TorBridgeSetRegistry => {
  const id = slotId ?? bridgeSetIdForConfig(config);
  const current = readTorBridgeSetRegistry(profileId);
  const nextConfig: TorBridgesConfig = {
    useBridges: config.useBridges === true,
    lines: [...config.lines],
    source:
      id === "recommended"
        ? "obfs4"
        : id === "snowflake"
          ? "snowflake"
          : id === "imported"
            ? "tb_import"
            : "custom",
  };
  return writeTorBridgeSetRegistry(profileId, {
    version: 1,
    activeId: id,
    sets: {
      ...current.sets,
      [id]: nextConfig,
    },
  });
};

export const selectTorBridgeSet = (
  profileId: string,
  id: TorBridgeSetId,
): Readonly<{ registry: TorBridgeSetRegistry; config: TorBridgesConfig; honesty: string }> => {
  const current = readTorBridgeSetRegistry(profileId);
  const nextId = parseTorBridgeSetId(id);
  const registry = writeTorBridgeSetRegistry(profileId, {
    ...current,
    activeId: nextId,
  });
  const config = registry.sets[nextId];
  const label = TOR_BRIDGE_SET_LABELS[nextId];
  const filled = isTorBridgeSetFilled(config);
  const honesty = filled
    ? `Bridge set · ${label} · ${config.lines.length} line(s) · switch applied · ≠ Tor Verified`
    : `Bridge set · ${label} · empty slot · paste/import or pick Recommended/Snowflake · ≠ Tor Verified`;
  return { registry, config, honesty };
};

export const cycleTorBridgeSet = (
  profileId: string,
  direction: -1 | 1,
): Readonly<{ registry: TorBridgeSetRegistry; config: TorBridgesConfig; honesty: string }> => {
  const current = readTorBridgeSetRegistry(profileId);
  const idx = TOR_BRIDGE_SET_ORDER.indexOf(current.activeId);
  const nextIdx = (idx + direction + TOR_BRIDGE_SET_ORDER.length) % TOR_BRIDGE_SET_ORDER.length;
  return selectTorBridgeSet(profileId, TOR_BRIDGE_SET_ORDER[nextIdx]!);
};
