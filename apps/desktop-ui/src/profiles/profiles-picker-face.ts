/**
 * Profiles picker face — Settings residue → shared face chrome → store slot label.
 * Local only · ≠ invent Soft L3 · ≠ multi-profile Pass · ≠ MainShell dump.
 */

import {
  readViteSettingsResidue,
  viteSettingsDisplayName,
} from "../settings/vite-settings-residue";
import {
  loadProfilesFaceChrome,
  readProfilesFaceChromeFromIndex,
  type ProfilesFaceChrome,
} from "./profiles-face-chrome";

export type ProfilesPickerFace = Readonly<{
  label: string;
  avatarUrl: string;
  /** True when label/avatar came from identity residue or shared face chrome. */
  fromIdentityResidue: boolean;
}>;

const faceFromChrome = (
  chrome: ProfilesFaceChrome | null,
  storeLabel: string,
  profileId: string,
): ProfilesPickerFace | null => {
  if (!chrome) {
    return null;
  }
  const label = chrome.displayName || chrome.username || storeLabel.trim() || profileId.trim() || "Profile";
  if (!chrome.displayName && !chrome.username && !chrome.avatarUrl) {
    return null;
  }
  return {
    label,
    avatarUrl: chrome.avatarUrl,
    fromIdentityResidue: true,
  };
};

/** Sync resolve for this WebView + shared face index (not AppData). */
export const resolveProfilesPickerFace = (
  profileId: string,
  storeLabel: string,
): ProfilesPickerFace => {
  const residue = readViteSettingsResidue(profileId);
  const displayName = viteSettingsDisplayName(residue);
  const username = (residue.username ?? "").trim();
  const avatarUrl = (residue.avatarUrl ?? "").trim();
  if (displayName || username || avatarUrl) {
    return {
      label: displayName || username || storeLabel.trim() || profileId.trim() || "Profile",
      avatarUrl,
      fromIdentityResidue: displayName.length > 0 || username.length > 0 || avatarUrl.length > 0,
    };
  }
  const indexed = faceFromChrome(
    readProfilesFaceChromeFromIndex(profileId),
    storeLabel,
    profileId,
  );
  if (indexed) {
    return indexed;
  }
  return {
    label: storeLabel.trim() || profileId.trim() || "Profile",
    avatarUrl: "",
    fromIdentityResidue: false,
  };
};

/** Async resolve including AppData face chrome (Tauri cross-profile isolation). */
export const resolveProfilesPickerFaceAsync = async (
  profileId: string,
  storeLabel: string,
): Promise<ProfilesPickerFace> => {
  const sync = resolveProfilesPickerFace(profileId, storeLabel);
  if (sync.fromIdentityResidue && sync.avatarUrl) {
    return sync;
  }
  if (sync.fromIdentityResidue && !sync.avatarUrl) {
    const chrome = await loadProfilesFaceChrome(profileId);
    if (chrome?.avatarUrl) {
      return {
        label: sync.label,
        avatarUrl: chrome.avatarUrl,
        fromIdentityResidue: true,
      };
    }
    return sync;
  }
  const chrome = await loadProfilesFaceChrome(profileId);
  return faceFromChrome(chrome, storeLabel, profileId) ?? sync;
};
