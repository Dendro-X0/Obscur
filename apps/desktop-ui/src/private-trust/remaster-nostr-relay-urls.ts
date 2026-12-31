/**
 * Remaster Obscur-Nostr relay URL resolve.
 * Residue enabled URLs, else Default Stable public pack · ≠ Soft L3 invent.
 */

import {
  REMASTER_DEFAULT_PUBLIC_RELAY_URLS,
} from "../settings/remaster-relay-presets";
import { readViteSettingsResidue } from "../settings/vite-settings-residue";

export const resolveRemasterNostrRelayUrls = (profileId: string): ReadonlyArray<string> => {
  const residue = readViteSettingsResidue(profileId);
  const fromResidue = residue.relayList
    .filter((row) => row.enabled !== false)
    .map((row) => row.url.trim())
    .filter((url) => /^wss?:\/\//i.test(url));
  if (fromResidue.length > 0) {
    return [...new Set(fromResidue)];
  }
  return [...REMASTER_DEFAULT_PUBLIC_RELAY_URLS];
};
