/**
 * Remaster Soft L3 — peer-facing identity announce (display name + avatar).
 * Rides DM carrier · trusted|muted peers only · ≠ invent contacts · ≠ kind-0 Pass.
 */

import { LOCAL_AVATAR_STORE_MAX_CHARS } from "../settings/local-avatar-file";

export const TRUST_PROFILE_ANNOUNCE_PREFIX = "obscur.trust.profile.v1:";
export const TRUST_PROFILE_ANNOUNCE_VERSION = 1 as const;
/** Allow compressed local data-URL faces (≠ invent remote CDN · ≠ kind-0 Pass). */
export const TRUST_PROFILE_AVATAR_MAX_CHARS = LOCAL_AVATAR_STORE_MAX_CHARS;

export type TrustProfileAnnouncePayload = Readonly<{
  v: typeof TRUST_PROFILE_ANNOUNCE_VERSION;
  kind: "profile_announce";
  eventId: string;
  fromPubkey: string;
  toPubkey: string;
  displayName: string;
  avatarUrl: string;
  createdAtUnixMs: number;
}>;

const normalizeHex = (value: string): string => value.trim().toLowerCase();

const newEventId = (): string => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return `prof${Date.now().toString(16)}${Math.random().toString(16).slice(2, 10)}`;
};

const normalizeDisplayName = (value: string | null | undefined): string => {
  const trimmed = (value ?? "").trim();
  if (!trimmed || trimmed.length > 80) {
    return trimmed.slice(0, 80);
  }
  return trimmed;
};

const normalizeAvatarUrl = (value: string | null | undefined): string => {
  const trimmed = (value ?? "").trim();
  if (!trimmed || trimmed.length > TRUST_PROFILE_AVATAR_MAX_CHARS) {
    return "";
  }
  if (
    !trimmed.startsWith("https://")
    && !trimmed.startsWith("http://")
    && !trimmed.startsWith("data:image/")
  ) {
    return "";
  }
  return trimmed;
};

export const buildTrustProfileAnnounce = (params: Readonly<{
  fromPubkey: string;
  toPubkey: string;
  displayName?: string | null;
  avatarUrl?: string | null;
  eventId?: string;
  createdAtUnixMs?: number;
}>): TrustProfileAnnouncePayload => {
  const fromPubkey = normalizeHex(params.fromPubkey);
  const toPubkey = normalizeHex(params.toPubkey);
  if (!fromPubkey || !toPubkey) {
    throw new Error("trust_profile_pubkey_required");
  }
  if (fromPubkey === toPubkey) {
    throw new Error("trust_profile_self_refused");
  }
  return {
    v: TRUST_PROFILE_ANNOUNCE_VERSION,
    kind: "profile_announce",
    eventId: (params.eventId ?? newEventId()).trim() || newEventId(),
    fromPubkey,
    toPubkey,
    displayName: normalizeDisplayName(params.displayName),
    avatarUrl: normalizeAvatarUrl(params.avatarUrl),
    createdAtUnixMs: params.createdAtUnixMs ?? Date.now(),
  };
};

export const encodeTrustProfileAnnounce = (payload: TrustProfileAnnouncePayload): string => (
  `${TRUST_PROFILE_ANNOUNCE_PREFIX}${JSON.stringify({
    v: payload.v,
    kind: payload.kind,
    eventId: payload.eventId,
    fromPubkey: payload.fromPubkey,
    toPubkey: payload.toPubkey,
    displayName: payload.displayName,
    avatarUrl: payload.avatarUrl,
    createdAtUnixMs: payload.createdAtUnixMs,
  })}`
);

export const isTrustProfileAnnouncePlaintext = (plaintext: string): boolean => (
  plaintext.trim().startsWith(TRUST_PROFILE_ANNOUNCE_PREFIX)
);

export const decodeTrustProfileAnnounce = (
  plaintext: string,
): TrustProfileAnnouncePayload | null => {
  const raw = plaintext.trim();
  if (!raw.startsWith(TRUST_PROFILE_ANNOUNCE_PREFIX)) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw.slice(TRUST_PROFILE_ANNOUNCE_PREFIX.length)) as Record<string, unknown>;
    if (parsed.v !== TRUST_PROFILE_ANNOUNCE_VERSION || parsed.kind !== "profile_announce") {
      return null;
    }
    const eventId = typeof parsed.eventId === "string" ? parsed.eventId.trim() : "";
    const fromPubkey = typeof parsed.fromPubkey === "string" ? normalizeHex(parsed.fromPubkey) : "";
    const toPubkey = typeof parsed.toPubkey === "string" ? normalizeHex(parsed.toPubkey) : "";
    const displayName = typeof parsed.displayName === "string"
      ? normalizeDisplayName(parsed.displayName)
      : "";
    const avatarUrl = typeof parsed.avatarUrl === "string"
      ? normalizeAvatarUrl(parsed.avatarUrl)
      : "";
    const createdAtUnixMs = typeof parsed.createdAtUnixMs === "number"
      && Number.isFinite(parsed.createdAtUnixMs)
      ? parsed.createdAtUnixMs
      : 0;
    if (!eventId || !fromPubkey || !toPubkey || fromPubkey === toPubkey) {
      return null;
    }
    if (!displayName && !avatarUrl) {
      return null;
    }
    return {
      v: TRUST_PROFILE_ANNOUNCE_VERSION,
      kind: "profile_announce",
      eventId,
      fromPubkey,
      toPubkey,
      displayName,
      avatarUrl,
      createdAtUnixMs,
    };
  } catch {
    return null;
  }
};

/** Peer whose label/avatar to update when announce is addressed to self. */
export const resolveTrustProfileAnnouncePeerForLocal = (params: Readonly<{
  payload: TrustProfileAnnouncePayload;
  localPubkey: string;
}>): string | null => {
  const local = normalizeHex(params.localPubkey);
  if (!local || params.payload.toPubkey !== local) {
    return null;
  }
  return params.payload.fromPubkey;
};
