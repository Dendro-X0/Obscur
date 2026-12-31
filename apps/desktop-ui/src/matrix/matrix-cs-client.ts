/**
 * Thin Matrix Client-Server API — remaster MP1 (donor: PWA C2).
 * Fetch only · thin Client-Server REST · cleartext rooms · no Olm · no PWA feature imports.
 */

import { MATRIX_CS_BUDGETS } from "./matrix-budgets";

export type MatrixLoginParams = Readonly<{
  homeserverUrl: string;
  userId: string;
  password: string;
  fetchImpl?: typeof fetch;
}>;

export type MatrixLoginResult = Readonly<{
  homeserverUrl: string;
  userId: string;
  accessToken: string;
  deviceId?: string;
}>;

export type MatrixRoomSummary = Readonly<{
  roomId: string;
  title: string;
  lastMessagePreview: string;
  lastMessageAtUnixMs: number;
}>;

export type MatrixTimelineMessage = Readonly<{
  eventId: string;
  roomId: string;
  body: string;
  sentAtUnixMs: number;
  senderUserId: string;
  /** MP3d — true when event type is m.room.encrypted (body = megolm ciphertext). */
  encrypted?: boolean;
  sessionId?: string;
  algorithm?: string;
}>;

export type MatrixClientSession = Readonly<{
  homeserverUrl: string;
  userId: string;
  accessToken: string;
  deviceId?: string;
}>;

type MatrixJson = Record<string, unknown>;

const normalizeHomeserverUrl = (url: string): string => (
  url.trim().replace(/\/+$/, "")
);

const matrixFetch = async (
  session: MatrixClientSession | { homeserverUrl: string },
  path: string,
  init: RequestInit,
  fetchImpl: typeof fetch,
): Promise<MatrixJson> => {
  const base = normalizeHomeserverUrl(session.homeserverUrl);
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  if ("accessToken" in session && session.accessToken) {
    headers.set("Authorization", `Bearer ${session.accessToken}`);
  }
  const response = await fetchImpl(`${base}${path}`, {
    ...init,
    headers,
  });
  const text = await response.text();
  let body: MatrixJson = {};
  if (text) {
    try {
      body = JSON.parse(text) as MatrixJson;
    } catch {
      body = { raw: text };
    }
  }
  if (!response.ok) {
    const errcode = typeof body.errcode === "string" ? body.errcode : "M_UNKNOWN";
    const error = typeof body.error === "string" ? body.error : response.statusText;
    throw new Error(`Matrix ${errcode}: ${error}`);
  }
  return body;
};

/** Password login — returns session fields for persistence. */
export const matrixLoginPassword = async (
  params: MatrixLoginParams,
): Promise<MatrixLoginResult> => {
  const fetchImpl = params.fetchImpl ?? fetch;
  const homeserverUrl = normalizeHomeserverUrl(params.homeserverUrl);
  const body = await matrixFetch(
    { homeserverUrl },
    "/_matrix/client/v3/login",
    {
      method: "POST",
      body: JSON.stringify({
        type: "m.login.password",
        identifier: {
          type: "m.id.user",
          user: params.userId.replace(/^@/, "").split(":")[0] ?? params.userId,
        },
        password: params.password,
        initial_device_display_name: "Obscur",
      }),
    },
    fetchImpl,
  );
  const accessToken = typeof body.access_token === "string" ? body.access_token : "";
  const userId = typeof body.user_id === "string" ? body.user_id : params.userId;
  const deviceId = typeof body.device_id === "string" ? body.device_id : undefined;
  if (!accessToken) {
    throw new Error("Matrix login: missing access_token");
  }
  return {
    homeserverUrl,
    userId,
    accessToken,
    deviceId,
  };
};

/** Validate an existing access token (SSO / Element export). */
export const matrixWhoami = async (
  params: Readonly<{
    homeserverUrl: string;
    accessToken: string;
    fetchImpl?: typeof fetch;
  }>,
): Promise<Readonly<{ userId: string; deviceId?: string }>> => {
  const fetchImpl = params.fetchImpl ?? fetch;
  const homeserverUrl = normalizeHomeserverUrl(params.homeserverUrl);
  const accessToken = params.accessToken.trim();
  if (!accessToken) {
    throw new Error("Matrix whoami: missing access_token");
  }
  const body = await matrixFetch(
    { homeserverUrl, userId: "", accessToken },
    "/_matrix/client/v3/account/whoami",
    { method: "GET" },
    fetchImpl,
  );
  const userId = typeof body.user_id === "string" ? body.user_id : "";
  if (!userId) {
    throw new Error("Matrix whoami: missing user_id");
  }
  return {
    userId,
    deviceId: typeof body.device_id === "string" ? body.device_id : undefined,
  };
};

type JoinedRoomState = {
  name?: string;
  canonicalAlias?: string;
  lastBody?: string;
  lastTs?: number;
};

const collectRoomSummariesFromSync = (syncBody: MatrixJson): MatrixRoomSummary[] => {
  const rooms = syncBody.rooms as MatrixJson | undefined;
  const join = (rooms?.join ?? {}) as Record<string, MatrixJson>;
  const summaries: MatrixRoomSummary[] = [];

  for (const [roomId, room] of Object.entries(join)) {
    const state: JoinedRoomState = {};
    const timelineEvents = (
      ((room.timeline as MatrixJson | undefined)?.events as unknown[]) ?? []
    ) as ReadonlyArray<MatrixJson>;
    const stateEvents = (
      ((room.state as MatrixJson | undefined)?.events as unknown[]) ?? []
    ) as ReadonlyArray<MatrixJson>;

    for (const event of [...stateEvents, ...timelineEvents]) {
      const type = typeof event.type === "string" ? event.type : "";
      const content = (event.content ?? {}) as MatrixJson;
      if (type === "m.room.name" && typeof content.name === "string") {
        state.name = content.name;
      }
      if (type === "m.room.canonical_alias" && typeof content.alias === "string") {
        state.canonicalAlias = content.alias;
      }
      if (type === "m.room.message" && typeof content.body === "string") {
        state.lastBody = content.body;
        state.lastTs = typeof event.origin_server_ts === "number"
          ? event.origin_server_ts
          : state.lastTs;
      }
    }

    summaries.push({
      roomId,
      title: state.name || state.canonicalAlias || roomId,
      lastMessagePreview: state.lastBody ?? "",
      lastMessageAtUnixMs: state.lastTs ?? 0,
    });
  }

  return summaries.sort((a, b) => b.lastMessageAtUnixMs - a.lastMessageAtUnixMs);
};

/** One-shot sync for joined rooms (filter: timeline limited). */
export const matrixSyncRooms = async (
  session: MatrixClientSession,
  options?: Readonly<{ fetchImpl?: typeof fetch; timeoutMs?: number }>,
): Promise<ReadonlyArray<MatrixRoomSummary>> => {
  const fetchImpl = options?.fetchImpl ?? fetch;
  const timeout = options?.timeoutMs ?? 0;
  const filter = encodeURIComponent(JSON.stringify({
    room: {
      timeline: { limit: MATRIX_CS_BUDGETS.syncTimelineLimit },
      state: { lazy_load_members: true },
    },
  }));
  const body = await matrixFetch(
    session,
    `/_matrix/client/v3/sync?timeout=${timeout}&filter=${filter}`,
    { method: "GET" },
    fetchImpl,
  );
  return collectRoomSummariesFromSync(body);
};

export const matrixListRoomMessages = async (
  session: MatrixClientSession,
  roomId: string,
  options?: Readonly<{ limit?: number; fetchImpl?: typeof fetch }>,
): Promise<ReadonlyArray<MatrixTimelineMessage>> => {
  const fetchImpl = options?.fetchImpl ?? fetch;
  const limit = options?.limit ?? MATRIX_CS_BUDGETS.roomMessagesLimit;
  const encodedRoom = encodeURIComponent(roomId);
  const body = await matrixFetch(
    session,
    `/_matrix/client/v3/rooms/${encodedRoom}/messages?dir=b&limit=${limit}`,
    { method: "GET" },
    fetchImpl,
  );
  const chunk = (body.chunk as unknown[] | undefined) ?? [];
  const messages: MatrixTimelineMessage[] = [];
  for (const raw of chunk) {
    const event = raw as MatrixJson;
    const eventId = typeof event.event_id === "string" ? event.event_id : "";
    const sender = typeof event.sender === "string" ? event.sender : "";
    const content = (event.content ?? {}) as MatrixJson;
    const sentAtUnixMs = typeof event.origin_server_ts === "number" ? event.origin_server_ts : 0;
    if (!eventId) {
      continue;
    }
    if (event.type === "m.room.message") {
      if (typeof content.body !== "string") {
        continue;
      }
      messages.push({
        eventId,
        roomId,
        body: content.body,
        sentAtUnixMs,
        senderUserId: sender,
      });
      continue;
    }
    // MP3d — Megolm ciphertext events for decrypt path.
    if (event.type === "m.room.encrypted" && typeof content.ciphertext === "string") {
      messages.push({
        eventId,
        roomId,
        body: content.ciphertext,
        sentAtUnixMs,
        senderUserId: sender,
        encrypted: true,
        sessionId: typeof content.session_id === "string" ? content.session_id : undefined,
        algorithm: typeof content.algorithm === "string" ? content.algorithm : undefined,
      });
    }
  }
  // API returns newest-first with dir=b; present ascending for UI.
  return messages.reverse();
};

export const matrixSendRoomText = async (
  session: MatrixClientSession,
  params: Readonly<{ roomId: string; body: string; txnId?: string; fetchImpl?: typeof fetch }>,
): Promise<Readonly<{ eventId: string }>> => {
  const fetchImpl = params.fetchImpl ?? fetch;
  const txnId = params.txnId ?? `obscur-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const encodedRoom = encodeURIComponent(params.roomId);
  const encodedTxn = encodeURIComponent(txnId);
  const body = await matrixFetch(
    session,
    `/_matrix/client/v3/rooms/${encodedRoom}/send/m.room.message/${encodedTxn}`,
    {
      method: "PUT",
      body: JSON.stringify({
        msgtype: "m.text",
        body: params.body,
      }),
    },
    fetchImpl,
  );
  const eventId = typeof body.event_id === "string" ? body.event_id : "";
  if (!eventId) {
    throw new Error("Matrix send: missing event_id");
  }
  return { eventId };
};

/** MP3d — PUT m.room.encrypted (Megolm ciphertext). */
export const matrixSendRoomEncrypted = async (
  session: MatrixClientSession,
  params: Readonly<{
    roomId: string;
    ciphertext: string;
    sessionId: string;
    senderKey: string;
    deviceId: string;
    algorithm?: string;
    txnId?: string;
    fetchImpl?: typeof fetch;
  }>,
): Promise<Readonly<{ eventId: string }>> => {
  const fetchImpl = params.fetchImpl ?? fetch;
  const txnId = params.txnId ?? `obscur-enc-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const encodedRoom = encodeURIComponent(params.roomId);
  const encodedTxn = encodeURIComponent(txnId);
  const body = await matrixFetch(
    session,
    `/_matrix/client/v3/rooms/${encodedRoom}/send/m.room.encrypted/${encodedTxn}`,
    {
      method: "PUT",
      body: JSON.stringify({
        algorithm: params.algorithm ?? "m.megolm.v1.aes-sha2",
        sender_key: params.senderKey,
        device_id: params.deviceId,
        session_id: params.sessionId,
        ciphertext: params.ciphertext,
      }),
    },
    fetchImpl,
  );
  const eventId = typeof body.event_id === "string" ? body.event_id : "";
  if (!eventId) {
    throw new Error("Matrix encrypted send: missing event_id");
  }
  return { eventId };
};

/** MP3g — POST /keys/upload (signed device + OTKs). */
export const matrixUploadKeys = async (
  session: MatrixClientSession,
  params: Readonly<{
    deviceKeys: Readonly<Record<string, unknown>>;
    oneTimeKeys: Readonly<Record<string, Readonly<Record<string, unknown>>>>;
    fetchImpl?: typeof fetch;
  }>,
): Promise<Readonly<{ oneTimeKeyCounts: Readonly<Record<string, number>> }>> => {
  const fetchImpl = params.fetchImpl ?? fetch;
  const body = await matrixFetch(
    session,
    "/_matrix/client/v3/keys/upload",
    {
      method: "POST",
      body: JSON.stringify({
        device_keys: params.deviceKeys,
        one_time_keys: params.oneTimeKeys,
      }),
    },
    fetchImpl,
  );
  const counts = (body.one_time_key_counts ?? {}) as Record<string, unknown>;
  const oneTimeKeyCounts: Record<string, number> = {};
  for (const [alg, n] of Object.entries(counts)) {
    if (typeof n === "number") {
      oneTimeKeyCounts[alg] = n;
    }
  }
  return { oneTimeKeyCounts };
};

/** MP3g — POST /keys/claim for peer OTKs. */
export const matrixClaimKeys = async (
  session: MatrixClientSession,
  params: Readonly<{
    /** userId → deviceId → algorithm */
    oneTimeKeys: Readonly<Record<string, Readonly<Record<string, string>>>>;
    timeoutMs?: number;
    fetchImpl?: typeof fetch;
  }>,
): Promise<Readonly<{ oneTimeKeys: unknown }>> => {
  const fetchImpl = params.fetchImpl ?? fetch;
  const body = await matrixFetch(
    session,
    "/_matrix/client/v3/keys/claim",
    {
      method: "POST",
      body: JSON.stringify({
        one_time_keys: params.oneTimeKeys,
        timeout: params.timeoutMs ?? 10_000,
      }),
    },
    fetchImpl,
  );
  return { oneTimeKeys: body.one_time_keys ?? {} };
};

/** MP3i — POST /keys/query for published device_keys (device list discovery). */
export const matrixQueryKeys = async (
  session: MatrixClientSession,
  params: Readonly<{
    /** userId → device ids (empty array = all known devices for that user) */
    deviceKeys: Readonly<Record<string, ReadonlyArray<string>>>;
    timeoutMs?: number;
    fetchImpl?: typeof fetch;
  }>,
): Promise<Readonly<{ deviceKeys: unknown; failures: unknown }>> => {
  const fetchImpl = params.fetchImpl ?? fetch;
  const body = await matrixFetch(
    session,
    "/_matrix/client/v3/keys/query",
    {
      method: "POST",
      body: JSON.stringify({
        device_keys: params.deviceKeys,
        timeout: params.timeoutMs ?? 10_000,
      }),
    },
    fetchImpl,
  );
  return {
    deviceKeys: body.device_keys ?? {},
    failures: body.failures ?? {},
  };
};

/**
 * MP3f — PUT sendToDevice (Olm prekey / m.room.encrypted to-device).
 * messages[userId][deviceId] = content object.
 */
export const matrixSendToDevice = async (
  session: MatrixClientSession,
  params: Readonly<{
    eventType: string;
    messages: Readonly<Record<string, Readonly<Record<string, unknown>>>>;
    txnId?: string;
    fetchImpl?: typeof fetch;
  }>,
): Promise<void> => {
  const fetchImpl = params.fetchImpl ?? fetch;
  const txnId = params.txnId ?? `obscur-todevice-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const encodedType = encodeURIComponent(params.eventType);
  const encodedTxn = encodeURIComponent(txnId);
  await matrixFetch(
    session,
    `/_matrix/client/v3/sendToDevice/${encodedType}/${encodedTxn}`,
    {
      method: "PUT",
      body: JSON.stringify({ messages: params.messages }),
    },
    fetchImpl,
  );
};

export type MatrixToDeviceEvent = Readonly<{
  sender: string;
  type: string;
  content: Readonly<Record<string, unknown>>;
}>;

/** MP3f — one-shot sync; return to-device events (empty if none). */
export const matrixSyncToDevice = async (
  session: MatrixClientSession,
  options?: Readonly<{ fetchImpl?: typeof fetch; since?: string | null; timeoutMs?: number }>,
): Promise<ReadonlyArray<MatrixToDeviceEvent>> => {
  const fetchImpl = options?.fetchImpl ?? fetch;
  const timeout = options?.timeoutMs ?? 0;
  const since = options?.since?.trim();
  const sinceQ = since ? `&since=${encodeURIComponent(since)}` : "";
  const body = await matrixFetch(
    session,
    `/_matrix/client/v3/sync?timeout=${timeout}${sinceQ}`,
    { method: "GET" },
    fetchImpl,
  );
  const toDevice = (body.to_device ?? {}) as MatrixJson;
  const events = (toDevice.events as unknown[] | undefined) ?? [];
  const out: MatrixToDeviceEvent[] = [];
  for (const raw of events) {
    const event = raw as MatrixJson;
    const type = typeof event.type === "string" ? event.type : "";
    const sender = typeof event.sender === "string" ? event.sender : "";
    const content = (event.content && typeof event.content === "object" && !Array.isArray(event.content))
      ? event.content as Record<string, unknown>
      : {};
    if (!type) {
      continue;
    }
    out.push({ sender, type, content });
  }
  return out;
};

/** Extract Olm prekey body from m.room.encrypted to-device content for a recipient curve25519. */
export const extractOlmPrekeyBodyFromToDeviceContent = (
  content: Readonly<Record<string, unknown>>,
  theirCurve25519: string,
): string | null => {
  const peer = theirCurve25519.trim();
  if (!peer) {
    return null;
  }
  const ciphertext = content.ciphertext;
  if (!ciphertext || typeof ciphertext !== "object" || Array.isArray(ciphertext)) {
    return null;
  }
  const entry = (ciphertext as Record<string, unknown>)[peer];
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    return null;
  }
  const body = (entry as Record<string, unknown>).body;
  return typeof body === "string" && body.trim().length > 0 ? body.trim() : null;
};

/** Deterministic 64-hex fingerprint for DmConversation.pubkey compatibility. */
export const matrixRoomIdToSyntheticPubkey = (roomId: string): string => {
  let hash = 0x811c9dc5;
  for (let i = 0; i < roomId.length; i += 1) {
    hash ^= roomId.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  const hex = (hash >>> 0).toString(16).padStart(8, "0");
  return (hex.repeat(8)).slice(0, 64);
};
