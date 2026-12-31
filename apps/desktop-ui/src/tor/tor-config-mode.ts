/**
 * R6i — Tor Settings Basic / Advanced UI mode (residue only).
 * Visibility policy · ≠ Tor Verified · ≠ connection-assist · ≠ Moat.
 */

import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "../settings/vite-settings-residue";

export type TorConfigMode = "basic" | "advanced";

export const DEFAULT_TOR_CONFIG_MODE: TorConfigMode = "basic";

export const parseTorConfigMode = (value: unknown): TorConfigMode => (
  value === "advanced" ? "advanced" : "basic"
);

export const readTorConfigMode = (profileId: string): TorConfigMode => {
  const residue = readViteSettingsResidue(profileId);
  return parseTorConfigMode(residue.uiSettings.torConfigMode);
};

export const writeTorConfigMode = (
  profileId: string,
  mode: TorConfigMode,
): TorConfigMode => {
  const next = parseTorConfigMode(mode);
  const residue = readViteSettingsResidue(profileId);
  writeViteSettingsResidue(profileId, {
    ...residue,
    uiSettings: {
      ...residue.uiSettings,
      torConfigMode: next,
    },
  });
  return next;
};
