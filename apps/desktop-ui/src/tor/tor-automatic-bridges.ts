/**
 * R6e3 — Use automatic bridges (Basic toggle · residue).
 * Gates E2 watch · ≠ Tor Verified · ≠ Ready invent · ≠ Moat.
 */

import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "../settings/vite-settings-residue";

export const DEFAULT_TOR_AUTOMATIC_BRIDGES = false;

export const parseTorAutomaticBridges = (value: unknown): boolean => value === true;

export const readTorAutomaticBridges = (profileId: string): boolean => {
  const residue = readViteSettingsResidue(profileId);
  return parseTorAutomaticBridges(residue.uiSettings.torAutomaticBridges);
};

export const writeTorAutomaticBridges = (
  profileId: string,
  enabled: boolean,
): boolean => {
  const next = enabled === true;
  const residue = readViteSettingsResidue(profileId);
  writeViteSettingsResidue(profileId, {
    ...residue,
    uiSettings: {
      ...residue.uiSettings,
      torAutomaticBridges: next,
    },
  });
  return next;
};

export const describeTorAutomaticBridgesHonesty = (enabled: boolean): string => (
  enabled
    ? (
      "Automatic bridges on · will try Recommended then Snowflake if stuck · "
      + "≠ Tor Verified · ≠ Ready invent"
    )
    : (
      "Automatic bridges off · use Try bridges / switch set manually · "
      + "≠ Tor Verified · ≠ Ready invent"
    )
);
