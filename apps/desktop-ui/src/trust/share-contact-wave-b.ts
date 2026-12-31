/**
 * Wave B — Share contact payloads for selective Add Friend.
 * Local payload helpers only · ≠ discovery directory Pass · ≠ Soft L3 invent.
 */

import { TRUST_PROFILE_AVATAR_MAX_CHARS } from "./trust-profile-announce";

export const SHARE_CONTACT_WAVE_B_STAMP = "scwb" as const;

const CONTACT_CARD_PREFIX = "obscur-card:";
const OB2_PREFIX = "OB2";
const HEX64 = /^(?:0x)?([0-9a-fA-F]{64})$/;

export type ShareContactCard = Readonly<{
  version: 1;
  pubkey: string;
  relays: ReadonlyArray<string>;
  issuedAt: number;
  expiresAt: number;
  label?: string;
  avatarUrl?: string;
}>;

export type DecodeShareTokenResult = Readonly<{
  ok: true;
  pubkey: string;
  source: "ob2" | "ob3" | "card";
  relays?: ReadonlyArray<string>;
  label?: string;
  avatarUrl?: string;
}> | Readonly<{
  ok: false;
  reason: string;
}>;

const toBase64Url = (value: string): string => {
  const encoded = typeof window === "undefined"
    ? Buffer.from(value, "utf-8").toString("base64")
    : window.btoa(unescape(encodeURIComponent(value)));
  return encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
};

const fromBase64Url = (value: string): string => {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(
    Math.ceil(value.length / 4) * 4,
    "=",
  );
  if (typeof window === "undefined") {
    return Buffer.from(padded, "base64").toString("utf-8");
  }
  return decodeURIComponent(escape(window.atob(padded)));
};

const checksum4 = (value: string): string => {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  const normalized = (hash >>> 0).toString(16).toUpperCase();
  return normalized.slice(-4).padStart(4, "0");
};

const normalizeRelays = (relays?: ReadonlyArray<string>): ReadonlyArray<string> => {
  if (!relays || relays.length === 0) {
    return [];
  }
  const unique = Array.from(new Set(relays.map((relay) => relay.trim()).filter(Boolean)));
  return unique.slice(0, 8);
};

const normalizeLabel = (value?: string): string | undefined => {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

const normalizePubkey = (value: string): string => value.trim().toLowerCase();

const parseHexPubkey = (value: string): string | null => {
  const match = HEX64.exec(value.trim());
  if (!match) {
    return null;
  }
  return normalizePubkey(match[1] ?? value);
};

const normalizeAvatarUrl = (value?: string): string | undefined => {
  const trimmed = (value ?? "").trim();
  if (!trimmed) {
    return undefined;
  }
  // Match Soft L3 announce budget · compressed local data URLs · ≠ invent remote CDN.
  if (trimmed.length > TRUST_PROFILE_AVATAR_MAX_CHARS) {
    return undefined;
  }
  if (
    !trimmed.startsWith("https://")
    && !trimmed.startsWith("http://")
    && !trimmed.startsWith("data:image/")
  ) {
    return undefined;
  }
  return trimmed;
};

export const buildShareContactCard = (params: Readonly<{
  pubkey: string;
  relays?: ReadonlyArray<string>;
  label?: string;
  avatarUrl?: string;
  nowUnixMs?: number;
  ttlMs?: number;
}>): ShareContactCard => {
  const now = params.nowUnixMs ?? Date.now();
  const ttlMs = Math.max(60_000, params.ttlMs ?? 1000 * 60 * 60 * 24 * 30);
  return {
    version: 1,
    pubkey: normalizePubkey(params.pubkey),
    relays: normalizeRelays(params.relays),
    label: normalizeLabel(params.label),
    avatarUrl: normalizeAvatarUrl(params.avatarUrl),
    issuedAt: now,
    expiresAt: now + ttlMs,
  };
};

export const encodeContactCard = (card: ShareContactCard): string => (
  `${CONTACT_CARD_PREFIX}${toBase64Url(JSON.stringify(card))}`
);

export const buildContactCardDeepLink = (card: ShareContactCard): string => {
  const encoded = encodeContactCard(card).slice(CONTACT_CARD_PREFIX.length);
  return `obscur://contact?card=${encodeURIComponent(encoded)}`;
};

export const encodeFriendCodeV2 = (params: Readonly<{
  pubkey: string;
  relays?: ReadonlyArray<string>;
}>): string => {
  const payload = {
    version: 2,
    pubkey: normalizePubkey(params.pubkey),
    relays: normalizeRelays(params.relays).slice(0, 4),
  };
  const body = toBase64Url(JSON.stringify(payload));
  return `${OB2_PREFIX}-${body}-${checksum4(body)}`;
};

export const decodeFriendCodeV2 = (input: string): DecodeShareTokenResult => {
  const trimmed = input.trim();
  if (!trimmed.toUpperCase().startsWith(`${OB2_PREFIX}-`)) {
    return { ok: false, reason: "invalid_prefix" };
  }
  const parts = trimmed.split("-");
  if (parts.length < 3) {
    return { ok: false, reason: "invalid_payload" };
  }
  const body = parts.slice(1, -1).join("-");
  const check = (parts[parts.length - 1] ?? "").toUpperCase();
  if (checksum4(body) !== check) {
    return { ok: false, reason: "checksum_mismatch" };
  }
  try {
    const parsed = JSON.parse(fromBase64Url(body)) as {
      version?: number;
      pubkey?: string;
      relays?: ReadonlyArray<string>;
    };
    if (parsed.version !== 2 || typeof parsed.pubkey !== "string") {
      return { ok: false, reason: "invalid_payload" };
    }
    const pubkey = parseHexPubkey(parsed.pubkey);
    if (!pubkey) {
      return { ok: false, reason: "invalid_pubkey" };
    }
    return {
      ok: true,
      pubkey,
      source: "ob2",
      relays: normalizeRelays(parsed.relays),
    };
  } catch {
    return { ok: false, reason: "invalid_payload" };
  }
};

const extractCardBody = (input: string): string | null => {
  const trimmed = input.trim();
  if (trimmed.startsWith(CONTACT_CARD_PREFIX)) {
    return trimmed.slice(CONTACT_CARD_PREFIX.length);
  }
  if (trimmed.startsWith("obscur://contact")) {
    try {
      const url = new URL(trimmed);
      const card = url.searchParams.get("card");
      if (card) {
        return decodeURIComponent(card);
      }
      const pathCard = url.pathname.replace(/^\/+/, "");
      return pathCard || null;
    } catch {
      const match = /[?&]card=([^&]+)/.exec(trimmed);
      return match?.[1] ? decodeURIComponent(match[1]) : null;
    }
  }
  return null;
};

export const decodeContactCardToken = (input: string): DecodeShareTokenResult => {
  const body = extractCardBody(input);
  if (!body) {
    return { ok: false, reason: "invalid_prefix" };
  }
  try {
    const parsed = JSON.parse(fromBase64Url(body)) as {
      version?: number;
      pubkey?: string;
      relays?: unknown;
      label?: unknown;
      avatarUrl?: unknown;
      expiresAt?: number;
    };
    if (parsed.version !== 1 || typeof parsed.pubkey !== "string") {
      return { ok: false, reason: "invalid_payload" };
    }
    const pubkey = parseHexPubkey(parsed.pubkey);
    if (!pubkey) {
      return { ok: false, reason: "invalid_pubkey" };
    }
    if (typeof parsed.expiresAt === "number" && parsed.expiresAt < Date.now()) {
      return { ok: false, reason: "expired" };
    }
    const relays = Array.isArray(parsed.relays)
      ? normalizeRelays(parsed.relays.filter((relay): relay is string => typeof relay === "string"))
      : [];
    return {
      ok: true,
      pubkey,
      source: "card",
      relays,
      label: typeof parsed.label === "string" ? normalizeLabel(parsed.label) : undefined,
      avatarUrl: typeof parsed.avatarUrl === "string"
        ? normalizeAvatarUrl(parsed.avatarUrl)
        : undefined,
    };
  } catch {
    return { ok: false, reason: "invalid_payload" };
  }
};

/** Resolve Wave B share tokens into a peer hex for Add. */
export const resolveShareTokenToPubkey = (input: string): DecodeShareTokenResult => {
  const trimmed = input.trim();
  if (!trimmed) {
    return { ok: false, reason: "empty" };
  }
  if (trimmed.toUpperCase().startsWith(`${OB2_PREFIX}-`)) {
    return decodeFriendCodeV2(trimmed);
  }
  if (
    trimmed.startsWith(CONTACT_CARD_PREFIX)
    || trimmed.startsWith("obscur://contact")
  ) {
    return decodeContactCardToken(trimmed);
  }
  return { ok: false, reason: "unsupported" };
};

export const shareContactWaveBInternals = {
  toBase64Url,
  fromBase64Url,
  checksum4,
};
