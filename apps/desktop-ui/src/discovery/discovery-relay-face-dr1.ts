/**
 * DR1 — Remaster Discovery relay face (friend-code alias + kind-0 enrich).
 * Publish Identity face to relays · Discovery vanity/pubkey enrich from relays.
 * ≠ Soft L3 invent · ≠ Continuity / Tor Verified · ≠ remote directory Pass · ≠ gaClaimable.
 */

import { createNostrEvent } from "@obscur/nostr/create-nostr-event";
import type { PrivateKeyHex } from "@dweb/crypto/private-key-hex";
import { readSessionSigningKey } from "../auth/session-signing-key";
import { resolveRemasterNostrRelayUrls } from "../private-trust/remaster-nostr-relay-urls";
import { isCanonicalFriendCode } from "../settings/friend-code-format";

export const DISCOVERY_RELAY_FACE_DR1 = true as const;
export const DISCOVERY_RELAY_FACE_DR1_STAMP = "dr1" as const;
export const DISCOVERY_RELAY_FACE_DR1_PROOF_GATE =
  "verify:discovery-relay-face-dr1" as const;
export const DISCOVERY_RELAY_FACE_DR1_OWNER =
  "apps/desktop-ui/src/discovery/discovery-relay-face-dr1.ts" as const;

export const DISCOVERY_RELAY_FACE_DR1_PASS_INVENT = false as const;
export const DISCOVERY_RELAY_FACE_DR1_SOFT_L3_INVENT = false as const;
export const DISCOVERY_RELAY_FACE_DR1_DIRECTORY_PASS_INVENT = false as const;

/** NIP-33 parameterized replaceable · same kind as PWA friend-code alias. */
export const FRIEND_CODE_ALIAS_KIND = 31950 as const;
export const FRIEND_CODE_ALIAS_LABEL = "obscur-friend-code" as const;

/** Skip huge local data-URL faces on public relays (username/alias still publish). */
export const DR1_RELAY_PICTURE_MAX_CHARS = 8_192;

export type DiscoveryRelayFaceHit = Readonly<{
  pubkey: string;
  friendCode?: string;
  displayName?: string;
  username?: string;
  avatarUrl?: string;
  about?: string;
  stamp: typeof DISCOVERY_RELAY_FACE_DR1_STAMP;
  softL3Invent: false;
}>;

export type PublishDiscoveryRelayFaceResult = Readonly<{
  ok: boolean;
  kind0Published: boolean;
  aliasPublished: boolean;
  successCount: number;
  totalRelays: number;
  error?: string;
  stamp: typeof DISCOVERY_RELAY_FACE_DR1_STAMP;
  softL3Invent: false;
}>;

type SocketFactory = (url: string) => WebSocket;

const openSocket = (
  url: string,
  factory: SocketFactory,
  timeoutMs = 8_000,
): Promise<WebSocket> => new Promise((resolve, reject) => {
  let settled = false;
  let socket: WebSocket;
  try {
    socket = factory(url);
  } catch (error) {
    reject(error instanceof Error ? error : new Error(String(error)));
    return;
  }
  const timer = setTimeout(() => {
    if (settled) {
      return;
    }
    settled = true;
    try {
      socket.close();
    } catch {
      // ignore
    }
    reject(new Error(`relay_connect_timeout:${url}`));
  }, timeoutMs);
  socket.addEventListener("open", () => {
    if (settled) {
      return;
    }
    settled = true;
    clearTimeout(timer);
    resolve(socket);
  });
  socket.addEventListener("error", () => {
    if (settled) {
      return;
    }
    settled = true;
    clearTimeout(timer);
    reject(new Error(`relay_connect_failed:${url}`));
  });
});

const publishEventToRelay = async (
  url: string,
  event: Readonly<{ id: string }>,
  factory: SocketFactory,
): Promise<boolean> => {
  const socket = await openSocket(url, factory);
  return new Promise((resolve) => {
    let done = false;
    const finish = (ok: boolean) => {
      if (done) {
        return;
      }
      done = true;
      try {
        socket.close();
      } catch {
        // ignore
      }
      resolve(ok);
    };
    const timer = setTimeout(() => finish(false), 8_000);
    socket.addEventListener("message", (raw) => {
      try {
        const parsed = JSON.parse(String(raw.data)) as unknown;
        if (!Array.isArray(parsed) || parsed[0] !== "OK") {
          return;
        }
        clearTimeout(timer);
        finish(parsed[2] === true || parsed[1] === event.id);
      } catch {
        // ignore
      }
    });
    try {
      socket.send(JSON.stringify(["EVENT", event]));
    } catch {
      clearTimeout(timer);
      finish(false);
    }
  });
};

const normalizePubkey = (value: string): string => value.trim().toLowerCase();

const parseKind0Content = (content: string): Readonly<{
  displayName?: string;
  username?: string;
  avatarUrl?: string;
  about?: string;
  inviteCode?: string;
}> => {
  try {
    const parsed = JSON.parse(content) as Record<string, unknown>;
    const displayName = typeof parsed.display_name === "string"
      ? parsed.display_name.trim()
      : (typeof parsed.displayName === "string" ? parsed.displayName.trim() : "");
    const username = typeof parsed.name === "string" ? parsed.name.trim() : "";
    const avatarUrl = typeof parsed.picture === "string" ? parsed.picture.trim() : "";
    const about = typeof parsed.about === "string" ? parsed.about.trim() : "";
    const inviteCode = typeof parsed.inviteCode === "string"
      ? parsed.inviteCode.trim().toUpperCase()
      : "";
    return {
      ...(displayName ? { displayName } : {}),
      ...(username ? { username } : {}),
      ...(avatarUrl ? { avatarUrl } : {}),
      ...(about ? { about } : {}),
      ...(inviteCode ? { inviteCode } : {}),
    };
  } catch {
    return {};
  }
};

const parseAliasEvent = (event: Readonly<{
  kind?: unknown;
  pubkey?: unknown;
  content?: unknown;
  tags?: unknown;
}>): Readonly<{ pubkey: string; friendCode: string }> | null => {
  if (event.kind !== FRIEND_CODE_ALIAS_KIND) {
    return null;
  }
  const author = normalizePubkey(typeof event.pubkey === "string" ? event.pubkey : "");
  if (author.length !== 64) {
    return null;
  }
  const tags = Array.isArray(event.tags) ? event.tags : [];
  let dTag = "";
  let label = "";
  for (const tag of tags) {
    if (!Array.isArray(tag) || typeof tag[0] !== "string") {
      continue;
    }
    if (tag[0] === "d" && typeof tag[1] === "string") {
      dTag = tag[1].trim().toUpperCase();
    }
    if (tag[0] === "l" && typeof tag[1] === "string") {
      label = tag[1].trim();
    }
  }
  if (label && label !== FRIEND_CODE_ALIAS_LABEL) {
    return null;
  }
  if (!isCanonicalFriendCode(dTag)) {
    return null;
  }
  return { pubkey: author, friendCode: dTag };
};

const relayPictureForPublish = (avatarUrl: string): string | undefined => {
  const trimmed = avatarUrl.trim();
  if (!trimmed) {
    return undefined;
  }
  if (trimmed.startsWith("data:image/") && trimmed.length > DR1_RELAY_PICTURE_MAX_CHARS) {
    return undefined;
  }
  if (trimmed.length > DR1_RELAY_PICTURE_MAX_CHARS) {
    return undefined;
  }
  return trimmed;
};

/**
 * Query relays for a friend-code alias and/or kind-0 face.
 * Soft enrich only · ≠ invent directory Pass.
 */
export const queryDiscoveryRelayFace = async (params: Readonly<{
  friendCode?: string | null;
  pubkey?: string | null;
  relayUrls: ReadonlyArray<string>;
  timeoutMs?: number;
  socketFactory?: SocketFactory;
  signal?: AbortSignal;
}>): Promise<DiscoveryRelayFaceHit | null> => {
  const friendCode = (params.friendCode ?? "").trim().toUpperCase();
  const pubkeyHint = normalizePubkey(params.pubkey ?? "");
  const urls = [...new Set(params.relayUrls.map((u) => u.trim()).filter((u) => /^wss?:\/\//i.test(u)))];
  if (urls.length === 0) {
    return null;
  }
  if (!friendCode && pubkeyHint.length < 8) {
    return null;
  }
  if (friendCode && !isCanonicalFriendCode(friendCode)) {
    return null;
  }

  const factory = params.socketFactory ?? ((url: string) => new WebSocket(url));
  const timeoutMs = params.timeoutMs ?? 5_500;
  const filters: Array<Record<string, unknown>> = [];
  if (friendCode) {
    filters.push({ kinds: [FRIEND_CODE_ALIAS_KIND], "#d": [friendCode], limit: 8 });
    filters.push({ kinds: [0], "#i": [friendCode], limit: 16 });
  }
  if (pubkeyHint.length === 64) {
    filters.push({ kinds: [0], authors: [pubkeyHint], limit: 1 });
  }
  if (filters.length === 0) {
    return null;
  }

  let aliasPubkey: string | null = null;
  let aliasCode: string | undefined;
  let kind0: ReturnType<typeof parseKind0Content> & { pubkey?: string } = {};

  await Promise.all(urls.map(async (url) => {
    if (params.signal?.aborted) {
      return;
    }
    let socket: WebSocket;
    try {
      socket = await openSocket(url, factory, Math.min(timeoutMs, 8_000));
    } catch {
      return;
    }
    await new Promise<void>((resolve) => {
      let settled = false;
      const subId = `dr1-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      const finish = () => {
        if (settled) {
          return;
        }
        settled = true;
        try {
          socket.send(JSON.stringify(["CLOSE", subId]));
        } catch {
          // ignore
        }
        try {
          socket.close();
        } catch {
          // ignore
        }
        resolve();
      };
      const timer = setTimeout(finish, timeoutMs);
      socket.addEventListener("message", (raw) => {
        if (settled || params.signal?.aborted) {
          return;
        }
        try {
          const parsed = JSON.parse(String(raw.data)) as unknown;
          if (!Array.isArray(parsed)) {
            return;
          }
          if (parsed[0] === "EOSE" && parsed[1] === subId) {
            clearTimeout(timer);
            finish();
            return;
          }
          if (parsed[0] !== "EVENT" || parsed[1] !== subId) {
            return;
          }
          const event = parsed[2] as {
            kind?: unknown;
            pubkey?: unknown;
            content?: unknown;
            tags?: unknown;
          };
          const alias = parseAliasEvent(event);
          if (alias && (!friendCode || alias.friendCode === friendCode)) {
            aliasPubkey = alias.pubkey;
            aliasCode = alias.friendCode;
          }
          if (event.kind === 0 && typeof event.pubkey === "string" && typeof event.content === "string") {
            const pk = normalizePubkey(event.pubkey);
            const face = parseKind0Content(event.content);
            const tags = Array.isArray(event.tags) ? event.tags : [];
            let tagInvite = "";
            for (const tag of tags) {
              if (Array.isArray(tag) && (tag[0] === "i" || tag[0] === "code") && typeof tag[1] === "string") {
                tagInvite = tag[1].trim().toUpperCase();
              }
            }
            const matchesInvite = !friendCode
              || (face.inviteCode ?? "").toUpperCase() === friendCode
              || tagInvite === friendCode
              || (pubkeyHint && pk === pubkeyHint)
              || (aliasPubkey && pk === aliasPubkey);
            if (matchesInvite && pk.length === 64) {
              kind0 = { ...face, pubkey: pk, ...(tagInvite ? { inviteCode: tagInvite } : {}) };
            }
          }
        } catch {
          // ignore
        }
      });
      try {
        socket.send(JSON.stringify(["REQ", subId, ...filters]));
      } catch {
        clearTimeout(timer);
        finish();
      }
    });
  }));

  const pubkey = normalizePubkey(kind0.pubkey ?? aliasPubkey ?? pubkeyHint);
  if (pubkey.length < 8) {
    return null;
  }
  const displayName = (kind0.displayName || kind0.username || "").trim();
  const username = (kind0.username || "").trim();
  const avatarUrl = (kind0.avatarUrl || "").trim();
  return {
    pubkey,
    stamp: DISCOVERY_RELAY_FACE_DR1_STAMP,
    softL3Invent: false,
    ...(aliasCode || friendCode ? { friendCode: aliasCode || friendCode } : {}),
    ...(displayName ? { displayName } : {}),
    ...(username ? { username } : {}),
    ...(avatarUrl ? { avatarUrl } : {}),
    ...(kind0.about ? { about: kind0.about } : {}),
  };
};

/** Best-effort publish kind-0 + friend-code alias after Identity save. */
export const publishDiscoveryRelayFace = async (params: Readonly<{
  profileId: string;
  publicKeyHex: string;
  friendCode: string;
  displayName?: string | null;
  username?: string | null;
  description?: string | null;
  avatarUrl?: string | null;
  relayUrls?: ReadonlyArray<string>;
  privateKeyHex?: string | null;
  socketFactory?: SocketFactory;
}>): Promise<PublishDiscoveryRelayFaceResult> => {
  const pubkey = normalizePubkey(params.publicKeyHex);
  const friendCode = params.friendCode.trim().toUpperCase();
  const sk = (params.privateKeyHex
    ?? readSessionSigningKey(params.profileId)
    ?? "").trim().toLowerCase();
  const relayUrls = params.relayUrls ?? resolveRemasterNostrRelayUrls(params.profileId);
  const urls = [...new Set(relayUrls.map((u) => u.trim()).filter((u) => /^wss?:\/\//i.test(u)))];
  const baseFail = {
    ok: false as const,
    kind0Published: false,
    aliasPublished: false,
    successCount: 0,
    totalRelays: urls.length,
    stamp: DISCOVERY_RELAY_FACE_DR1_STAMP,
    softL3Invent: false as const,
  };
  if (pubkey.length !== 64 || !sk || urls.length === 0) {
    return {
      ...baseFail,
      error: !sk ? "session_key_required" : (urls.length === 0 ? "no_relays" : "pubkey_required"),
    };
  }
  if (!isCanonicalFriendCode(friendCode)) {
    return { ...baseFail, error: "friend_code_required" };
  }

  const factory = params.socketFactory ?? ((url: string) => new WebSocket(url));
  const displayName = (params.displayName ?? "").trim();
  const username = (params.username ?? "").trim();
  const about = (params.description ?? "").trim();
  const picture = relayPictureForPublish(params.avatarUrl ?? "");
  const kind0Content = JSON.stringify({
    ...(username ? { name: username } : {}),
    ...(displayName ? { display_name: displayName } : (username ? { display_name: username } : {})),
    ...(about ? { about } : {}),
    ...(picture ? { picture } : {}),
    inviteCode: friendCode,
  });

  try {
    const kind0 = await createNostrEvent({
      privateKeyHex: sk as PrivateKeyHex,
      kind: 0,
      content: kind0Content,
      tags: [
        ["i", friendCode],
        ["code", friendCode],
      ],
    });
    const alias = await createNostrEvent({
      privateKeyHex: sk as PrivateKeyHex,
      kind: FRIEND_CODE_ALIAS_KIND,
      content: JSON.stringify({ v: 1, code: friendCode, pubkey }),
      tags: [
        ["d", friendCode],
        ["p", pubkey],
        ["l", FRIEND_CODE_ALIAS_LABEL],
      ],
    });

    const outcomes = await Promise.all(urls.map(async (url) => {
      const [k0, al] = await Promise.all([
        publishEventToRelay(url, kind0, factory).catch(() => false),
        publishEventToRelay(url, alias, factory).catch(() => false),
      ]);
      return { k0, al };
    }));
    const kind0Published = outcomes.some((row) => row.k0);
    const aliasPublished = outcomes.some((row) => row.al);
    const successCount = outcomes.filter((row) => row.k0 || row.al).length;
    return {
      ok: kind0Published || aliasPublished,
      kind0Published,
      aliasPublished,
      successCount,
      totalRelays: urls.length,
      stamp: DISCOVERY_RELAY_FACE_DR1_STAMP,
      softL3Invent: false,
      ...(kind0Published || aliasPublished ? {} : { error: "relay_publish_failed" }),
    };
  } catch (error) {
    return {
      ...baseFail,
      error: error instanceof Error ? error.message : "relay_publish_failed",
    };
  }
};
