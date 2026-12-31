/**
 * PP2 — clear orphan CRM / chat residue when remaster identity is recreated.
 * Previous A↔B edges and vanity placeholders must not haunt the new key on this profile.
 * ≠ Continuity Pass · ≠ Soft L3 invent · ≠ gaClaimable · ≠ invent contacts.
 */

import { clearProfilesFaceChrome } from "../profiles/profiles-face-chrome";
import {
  emptyVitePrivateTrustResidue,
  writeVitePrivateTrustResidue,
} from "../private-trust/vite-private-trust-residue";
import {
  EMPTY_VITE_SETTINGS_RESIDUE,
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "../settings/vite-settings-residue";
import { getViteTrustCrmStorageKey, writeViteTrustCrmResidue } from "../trust/vite-trust-residue";
import { resolveTauriInvoke } from "../shell/window-tauri";

export const PP2_ORPHAN_CRM_CLEAR = true as const;
export const PP2_PASS_INVENT = false as const;
export const PP2_CONTINUITY_PASS_INVENT = false as const;
export const PP2_SOFT_L3_INVENT = false as const;
export const PP2_GA_CLAIMABLE_INVENT = false as const;
export const PP2_STAMP = "pp2" as const;

export const PP2_NAMED_ASK = "PP2" as const;
export const PP2_PROOF_GATE = "verify:pp2-orphan-crm-clear" as const;
export const PP2_OWNER =
  "apps/desktop-ui/src/auth/orphan-crm-on-identity-recreate.ts" as const;

/** Profile-scoped localStorage prefixes that survive identity loss and poison new keys. */
export const PP2_ORPHAN_STORAGE_PREFIXES = [
  "obscur.desktop-ui.trust.crm.v1",
  /** Hub CX — lab chat residue otherwise resurrects hex ghosts after key recreate. */
  "obscur.desktop-ui.private-trust.lab.v1",
  "obscur.vite.conversation-archives.v1",
  "obscur.vite.conversation-unread.v1",
  "obscur.vite.conversation-mutes.v1",
  "obscur.vite.conversation-pins.v1",
  "obscur.vite.message-stars.v1",
  "obscur.vite.thread-notes.v1",
  "obscur.vite.composer-drafts.v1",
  "obscur.vite.local-message-edits.v1",
  "obscur.discovery.search-history.v1",
  "obscur.peer_trust.v1",
  /** Hub CX — multiparty rooms otherwise haunt Groups after key recreate. */
  "obscur.desktop-ui.groups.multiparty.v1",
] as const;

export type ClearOrphanCrmResult = Readonly<{
  clearedKeys: number;
  trustCrmCleared: boolean;
  nativeWipeAttempted: boolean;
  nativeWipeOk: boolean;
  previousPublicKeyHex: string | null;
  nextPublicKeyHex: string;
}>;

const profileScopedKey = (prefix: string, profileId: string): string => (
  `${prefix}::${profileId.trim() || "default"}`
);

const removeLocalKey = (key: string): boolean => {
  if (typeof window === "undefined" || !window.localStorage) {
    return false;
  }
  try {
    if (window.localStorage.getItem(key) === null) {
      return false;
    }
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
};

/**
 * Clear device-local CRM/chat/face residue for this hard profile on key recreate.
 * Also empties Settings face + face.chrome so create does not inherit prior Identity.
 * Dispatches residue-changed events so module-level lab Maps flush in-memory ghosts.
 */
export const clearOrphanCrmOnIdentityRecreate = async (params: Readonly<{
  profileId: string;
  previousPublicKeyHex: string | null;
  nextPublicKeyHex: string;
  /** Inject native wipe · default best-effort Tauri persistence wipe. */
  wipeNativeProfile?: () => Promise<boolean>;
}>): Promise<ClearOrphanCrmResult> => {
  const profileId = params.profileId.trim() || "default";
  let clearedKeys = 0;

  for (const prefix of PP2_ORPHAN_STORAGE_PREFIXES) {
    if (removeLocalKey(profileScopedKey(prefix, profileId))) {
      clearedKeys += 1;
    }
  }

  // Empty CRM residue so readers do not resurrect stale edges after recreate.
  const trustKey = getViteTrustCrmStorageKey(profileId);
  if (
    typeof window !== "undefined"
    && window.localStorage
    && window.localStorage.getItem(trustKey) !== null
  ) {
    clearedKeys += 1;
  }
  writeViteTrustCrmResidue(profileId, { edges: [], labels: {}, avatars: {} });

  // Empty lab chat residue + notify in-memory Maps (module-level singletons).
  writeVitePrivateTrustResidue(profileId, emptyVitePrivateTrustResidue());

  // Clear Identity face chrome (name/avatar/friend code) · keep UI/privacy prefs.
  const settings = readViteSettingsResidue(profileId);
  writeViteSettingsResidue(profileId, {
    ...EMPTY_VITE_SETTINGS_RESIDUE,
    relayList: settings.relayList,
    privacySettings: settings.privacySettings,
    uiSettings: settings.uiSettings,
    boundIdentityPublicKeyHex: "",
  });
  await clearProfilesFaceChrome({ profileId });

  let nativeWipeAttempted = false;
  let nativeWipeOk = false;
  const wipe = params.wipeNativeProfile ?? defaultNativeProfileWipe(profileId);
  if (wipe) {
    nativeWipeAttempted = true;
    try {
      nativeWipeOk = await wipe();
    } catch {
      nativeWipeOk = false;
    }
  }

  return {
    clearedKeys,
    trustCrmCleared: true,
    nativeWipeAttempted,
    nativeWipeOk,
    previousPublicKeyHex: params.previousPublicKeyHex,
    nextPublicKeyHex: params.nextPublicKeyHex.trim().toLowerCase(),
  };
};

const defaultNativeProfileWipe = (
  profileId: string,
): (() => Promise<boolean>) | null => {
  if (resolveTauriInvoke() === null) {
    return null;
  }
  return async () => {
    const invoke = resolveTauriInvoke();
    if (!invoke) {
      return false;
    }
    try {
      // K15 / R26 — clear SQLite relationship + message rows · keep profile slot.
      const result = await invoke<{ ok?: boolean }>("engine_invoke", {
        request: {
          engine: "persistence",
          method: "wipeProfileLocalData",
          profileId,
          params: { removeProfileRow: false },
        },
      });
      return result?.ok !== false;
    } catch {
      return false;
    }
  };
};
