/**
 * Discovery people resolve — durable share tokens + local vanity honesty.
 * OB2 / OB3 / contact card / hex → pubkey Exact Match.
 * OBSCUR-XXXXXX Settings vanity → local claim or unresolved honesty
 *   (≠ relay alias Pass · ≠ invent remote directory).
 */

import {
  getViteIdentityRecordStorageKey,
  parseViteIdentityRecord,
} from "../auth/vite-passphrase-device-unlock";
import {
  isCanonicalFriendCode,
  normalizeFriendCodeSuffixInput,
  FRIEND_CODE_PREFIX,
} from "../settings/friend-code-format";
import { lookupFriendCodeDeviceClaim } from "../settings/friend-code-device-claims";
import { listLocalFriendCodeClaims } from "../settings/friend-code-uniqueness";
import { readViteSettingsResidue } from "../settings/vite-settings-residue";
import { classifyAddPeerInput } from "../trust/classify-add-peer-input";
import { normalizePeerPubkey } from "../trust/ports";

export type DiscoveryPeopleResolveVia =
  | "hex"
  | "ob2"
  | "ob3"
  | "card"
  | "legacy_code"
  | "sealed"
  | "local_friend_code"
  | "relay_face"
  | "vanity_unresolved";

export type DiscoveryPeopleResolve =
  | Readonly<{
    kind: "pubkey";
    pubkey: string;
    via: Exclude<
      DiscoveryPeopleResolveVia,
      "local_friend_code" | "vanity_unresolved" | "sealed"
    >;
    /** Share contact card label · device-local CRM apply · ≠ invent remote directory. */
    label?: string;
    /** Share contact card avatar · device-local CRM apply · ≠ invent remote avatar Pass. */
    avatarUrl?: string;
  }>
  | Readonly<{
    kind: "local_friend_code";
    friendCode: string;
    profileId: string;
    displayName: string;
    username: string;
    avatarUrl: string;
    description: string;
  }>
  | Readonly<{
    kind: "vanity_unresolved";
    friendCode: string;
  }>
  | Readonly<{ kind: "none" }>;

const viaFromPathChip = (
  pathChip: string,
): Exclude<
  DiscoveryPeopleResolveVia,
  "local_friend_code" | "vanity_unresolved" | "sealed"
> => {
  if (pathChip === "ob2") return "ob2";
  if (pathChip === "ob3") return "ob3";
  if (pathChip === "card") return "card";
  if (pathChip === "legacy_code") return "legacy_code";
  if (pathChip === "relay_face") return "relay_face";
  return "hex";
};

export const normalizeDiscoveryFriendCode = (raw: string): string | null => {
  const trimmed = raw.trim().toUpperCase();
  if (!trimmed) {
    return null;
  }
  if (isCanonicalFriendCode(trimmed)) {
    return trimmed;
  }
  const suffix = normalizeFriendCodeSuffixInput(trimmed);
  if (suffix.length !== 6) {
    return null;
  }
  const built = `${FRIEND_CODE_PREFIX}-${suffix}`;
  return isCanonicalFriendCode(built) ? built : null;
};

const readProfilePubkeyFromStore = (
  profileId: string,
  store: Storage,
): string | null => {
  const keys = [
    getViteIdentityRecordStorageKey(profileId),
    `identity::${profileId}`,
  ];
  for (const key of keys) {
    const raw = store.getItem(key);
    if (!raw) {
      continue;
    }
    try {
      const parsed = parseViteIdentityRecord(JSON.parse(raw));
      const pubkey = normalizePeerPubkey(parsed?.publicKeyHex ?? "");
      if (pubkey.length >= 8) {
        return pubkey;
      }
    } catch {
      // ignore corrupt identity rows
    }
  }
  return null;
};

export type ResolveDiscoveryPeopleOptions = Readonly<{
  /** Active remaster profile — other on-device claims with a pubkey become Add-contact Exact Match. */
  activeProfileId?: string;
}>;

export const resolveDiscoveryPeopleQuery = (
  raw: string,
  storage?: Storage,
  options?: ResolveDiscoveryPeopleOptions,
): DiscoveryPeopleResolve => {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { kind: "none" };
  }

  const classified = classifyAddPeerInput(trimmed);
  if (classified.kind === "hex" && classified.peerPubkey) {
    const label = (classified.peerLabel ?? "").trim();
    const avatarUrl = (classified.peerAvatarUrl ?? "").trim();
    return {
      kind: "pubkey",
      pubkey: classified.peerPubkey,
      via: viaFromPathChip(classified.pathChip),
      ...(label ? { label } : {}),
      ...(avatarUrl ? { avatarUrl } : {}),
    };
  }

  const looksLikeVanity = classified.deferredHint === "vanity"
    || trimmed.toUpperCase().startsWith(`${FRIEND_CODE_PREFIX}-`);
  if (!looksLikeVanity) {
    return { kind: "none" };
  }

  const friendCode = normalizeDiscoveryFriendCode(trimmed);
  if (!friendCode) {
    return { kind: "none" };
  }

  const activeProfileId = (options?.activeProfileId ?? "").trim() || "default";
  const store = storage
    ?? (typeof window !== "undefined" ? window.localStorage : undefined);

  // Cross-WebView claims (Tauri dual windows) — partition-local storage alone misses peers.
  const deviceClaim = lookupFriendCodeDeviceClaim(friendCode);
  if (
    deviceClaim
    && deviceClaim.profileId !== activeProfileId
    && deviceClaim.pubkey.length >= 8
  ) {
    return {
      kind: "pubkey",
      pubkey: deviceClaim.pubkey,
      via: "legacy_code",
      label: deviceClaim.displayName || friendCode,
      ...(deviceClaim.avatarUrl ? { avatarUrl: deviceClaim.avatarUrl } : {}),
    };
  }

  // Active window's own Settings residue — even if uniqueness scan miss-ordered.
  if (store) {
    const selfResidue = readViteSettingsResidue(activeProfileId);
    if (selfResidue.friendCode.trim().toUpperCase() === friendCode) {
      const username = selfResidue.username.trim();
      const displayName = selfResidue.displayName.trim() || username || activeProfileId;
      return {
        kind: "local_friend_code",
        friendCode,
        profileId: activeProfileId,
        displayName,
        username,
        avatarUrl: selfResidue.avatarUrl.trim(),
        description: selfResidue.description.trim(),
      };
    }
  }

  if (store) {
    const claim = listLocalFriendCodeClaims(store).find(
      (row) => row.friendCode === friendCode,
    );
    if (claim) {
      const residue = readViteSettingsResidue(claim.profileId);
      const username = residue.username.trim();
      const displayName = residue.displayName.trim()
        || username
        || claim.profileId;
      // Same-partition peer profile: friend code → durable pubkey already on this machine.
      // Prefer AS1 face bind, then identity record · ≠ invent · ≠ remote directory.
      if (claim.profileId !== activeProfileId) {
        const bound = normalizePeerPubkey(residue.boundIdentityPublicKeyHex);
        const pubkey = bound.length >= 8
          ? bound
          : readProfilePubkeyFromStore(claim.profileId, store);
        if (pubkey) {
          const avatarUrl = residue.avatarUrl.trim();
          return {
            kind: "pubkey",
            pubkey,
            via: "legacy_code",
            label: displayName || friendCode,
            ...(avatarUrl ? { avatarUrl } : {}),
          };
        }
      }
      return {
        kind: "local_friend_code",
        friendCode,
        profileId: claim.profileId,
        displayName,
        username,
        avatarUrl: residue.avatarUrl.trim(),
        description: residue.description.trim(),
      };
    }
  }

  return { kind: "vanity_unresolved", friendCode };
};

/** Status when pubkey came from DR1 relay alias / kind-0 enrich. */
export const discoveryRelayFaceResolveStatus = (): string => (
  "Relay face · friend-code alias / kind-0 enrich · open Connection Profile · remote directory Pass not claimed"
);

export const discoveryPeopleResolveStatus = (
  resolve: DiscoveryPeopleResolve,
): string | null => {
  switch (resolve.kind) {
    case "pubkey":
      if (resolve.via === "ob2") {
        return "Exact OB2 match · open Connection Profile · relay directory Pass not claimed";
      }
      if (resolve.via === "ob3") {
        return "Exact OB3 match · open Connection Profile · relay directory Pass not claimed";
      }
      if (resolve.via === "card") {
        return "Exact contact card · open Connection Profile · relay directory Pass not claimed";
      }
      if (resolve.via === "relay_face") {
        return discoveryRelayFaceResolveStatus();
      }
      return "Exact pubkey candidate · open Connection Profile · relay discovery Pass not claimed";
    case "local_friend_code":
      return `Local friend code on this device (${resolve.profileId}) · not a remote stranger resolve`;
    case "vanity_unresolved":
      return "Vanity OBSCUR code · local miss · relay face lookup may enrich · Share Me OB2/QR still works · remote directory Pass not claimed";
    default:
      return null;
  }
};
