/**
 * R6j — Relays Settings Basic / Advanced UI mode (residue only).
 * Visibility policy · ≠ live mesh · ≠ Tor Verified · ≠ Continuity Pass.
 */

import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "./vite-settings-residue";

export type RelayConfigMode = "basic" | "advanced";

export const DEFAULT_RELAY_CONFIG_MODE: RelayConfigMode = "basic";

export const parseRelayConfigMode = (value: unknown): RelayConfigMode => (
  value === "advanced" ? "advanced" : "basic"
);

export const readRelayConfigMode = (profileId: string): RelayConfigMode => {
  const residue = readViteSettingsResidue(profileId);
  return parseRelayConfigMode(residue.uiSettings.relayConfigMode);
};

export const writeRelayConfigMode = (
  profileId: string,
  mode: RelayConfigMode,
): RelayConfigMode => {
  const next = parseRelayConfigMode(mode);
  const residue = readViteSettingsResidue(profileId);
  writeViteSettingsResidue(profileId, {
    ...residue,
    uiSettings: {
      ...residue.uiSettings,
      relayConfigMode: next,
    },
  });
  return next;
};
