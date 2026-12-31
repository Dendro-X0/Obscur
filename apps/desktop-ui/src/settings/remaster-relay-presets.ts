/**
 * R6j — remaster local relay residue presets (Basic pack).
 * Residue write only · ≠ live mesh · ≠ Tor Verified · ≠ Continuity Pass.
 */

import type { ContinuityM1RelayEntry } from "../continuity/continuity-m1-snapshot";
import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
  type ViteSettingsResidue,
} from "./vite-settings-residue";

/** Default Stable public pack (clearnet convenience · not an uptime SLA). */
export const REMASTER_DEFAULT_PUBLIC_RELAY_URLS: ReadonlyArray<string> = Object.freeze([
  "wss://nos.lol",
  "wss://relay.primal.net",
  "wss://relay.damus.io",
]);

export const buildDefaultPublicRelayList = (): ReadonlyArray<ContinuityM1RelayEntry> => (
  REMASTER_DEFAULT_PUBLIC_RELAY_URLS.map((url) => ({
    url,
    enabled: true,
  }))
);

/** Replace local relay residue with Default Stable public pack · ≠ live mesh. */
export const applyDefaultPublicRelayPack = (profileId: string): ViteSettingsResidue => {
  const current = readViteSettingsResidue(profileId);
  return writeViteSettingsResidue(profileId, {
    ...current,
    relayList: [...buildDefaultPublicRelayList()],
  });
};
