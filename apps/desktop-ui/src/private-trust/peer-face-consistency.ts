/**
 * Dual-window / Soft L3 peer-face consistency helpers.
 * Compress oversized local data URLs · apply friend-code claims → trusted CRM.
 * ≠ invent Soft L3 Fixed · ≠ kind-0 / remote sync Pass · ≠ invent contacts.
 */

import {
  fitLocalAvatarDataUrl,
  LOCAL_AVATAR_STORE_MAX_CHARS,
} from "../settings/local-avatar-file";
import {
  listFriendCodeDeviceClaims,
} from "../settings/friend-code-device-claims";
import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "../settings/vite-settings-residue";
import {
  isTrustedContactForDial,
  normalizePeerPubkey,
  type TrustPorts,
} from "../trust/ports";

/** Fit a face URL for Soft L3 announce / CRM store (data URLs only). */
export const fitPeerFaceAvatarUrl = async (avatarUrl: string): Promise<string> => {
  const trimmed = avatarUrl.trim();
  if (!trimmed) {
    return "";
  }
  if (!trimmed.startsWith("data:image/")) {
    return trimmed;
  }
  if (trimmed.length <= LOCAL_AVATAR_STORE_MAX_CHARS) {
    return trimmed;
  }
  return (await fitLocalAvatarDataUrl(trimmed)) ?? "";
};

/**
 * Migrate this profile's Settings residue avatar if it still exceeds store budget
 * (e.g. pre-compress picks). Triggers residue-changed for announce republish.
 */
export const migrateOversizedSelfAvatarResidue = async (
  profileId: string,
): Promise<boolean> => {
  const id = profileId.trim() || "default";
  const residue = readViteSettingsResidue(id);
  const current = (residue.avatarUrl ?? "").trim();
  if (!current.startsWith("data:image/") || current.length <= LOCAL_AVATAR_STORE_MAX_CHARS) {
    return false;
  }
  const fitted = await fitLocalAvatarDataUrl(current);
  if (!fitted || fitted === current) {
    return false;
  }
  writeViteSettingsResidue(id, {
    ...residue,
    avatarUrl: fitted,
  });
  return true;
};

/**
 * For each trusted|muted edge, copy display/avatar from on-device friend-code claims
 * (Tauri cross-window bus). Compresses oversized claim avatars before CRM write.
 */
export const applyDeviceClaimsToTrustedCrm = async (
  trustPorts: TrustPorts,
): Promise<number> => {
  if (!trustPorts.setPeerLabel) {
    return 0;
  }
  let edges: Awaited<ReturnType<TrustPorts["listEdges"]>> = [];
  try {
    edges = await trustPorts.listEdges();
  } catch {
    return 0;
  }
  const claims = listFriendCodeDeviceClaims();
  const byPubkey = new Map(
    claims
      .map((claim) => [normalizePeerPubkey(claim.pubkey), claim] as const)
      .filter(([pubkey]) => Boolean(pubkey)),
  );
  let applied = 0;
  for (const edge of edges) {
    if (!isTrustedContactForDial(edge.state)) {
      continue;
    }
    const peer = normalizePeerPubkey(edge.peerPubkey);
    const claim = byPubkey.get(peer);
    if (!claim) {
      continue;
    }
    const label = (claim.displayName ?? "").trim();
    let avatarUrl = (claim.avatarUrl ?? "").trim();
    if (avatarUrl) {
      avatarUrl = await fitPeerFaceAvatarUrl(avatarUrl);
    }
    if (!label && !avatarUrl) {
      continue;
    }
    const sameLabel = !label || label === (edge.displayLabel ?? "").trim();
    const sameAvatar = !avatarUrl || avatarUrl === (edge.avatarUrl ?? "").trim();
    if (sameLabel && sameAvatar) {
      continue;
    }
    try {
      await trustPorts.setPeerLabel({
        peerPubkey: peer,
        ...(label ? { label } : {}),
        ...(avatarUrl ? { avatarUrl } : {}),
      });
      applied += 1;
    } catch {
      // quota / native FS — best-effort
    }
  }
  return applied;
};
