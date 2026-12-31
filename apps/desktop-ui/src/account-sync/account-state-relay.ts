/**
 * AS4b — decentralized relay carrier for Plane A sealed account-state (kind 30078).
 * Relays ≠ Obscur-Nostr chat Pass · ≠ Continuity Pass · claimable false.
 */

import type { PrivateKeyHex } from "@dweb/crypto/private-key-hex";
import { createNostrEvent } from "@obscur/nostr/create-nostr-event";

export const ACCOUNT_SPINE_SYNC_RELAY_KIND = 30078 as const;
export const ACCOUNT_SPINE_SYNC_RELAY_D_TAG = "obscur-account-state-v1" as const;

export type AccountStateRelayPublishResult = Readonly<{
  ok: boolean;
  eventId?: string;
  successCount: number;
  totalRelays: number;
  error?: string;
}>;

export type AccountStateRelayFetchResult = Readonly<{
  ok: boolean;
  sealedEnvelopeJson?: string;
  eventId?: string;
  error?: string;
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

const publishToRelay = async (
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

export const publishAccountStateToRelays = async (params: Readonly<{
  privateKeyHex: string;
  sealedEnvelopeJson: string;
  relayUrls: ReadonlyArray<string>;
  socketFactory?: SocketFactory;
}>): Promise<AccountStateRelayPublishResult> => {
  const urls = [...new Set(params.relayUrls.map((u) => u.trim()).filter(Boolean))];
  const sk = params.privateKeyHex.trim().toLowerCase();
  const sealed = params.sealedEnvelopeJson.trim();
  if (!sk || !sealed) {
    return { ok: false, successCount: 0, totalRelays: urls.length, error: "relay_params_required" };
  }
  if (urls.length === 0) {
    return { ok: false, successCount: 0, totalRelays: 0, error: "nostr_relays_required" };
  }
  const factory = params.socketFactory ?? ((url: string) => new WebSocket(url));
  const event = await createNostrEvent({
    privateKeyHex: sk as PrivateKeyHex,
    kind: ACCOUNT_SPINE_SYNC_RELAY_KIND,
    content: sealed,
    tags: [
      ["d", ACCOUNT_SPINE_SYNC_RELAY_D_TAG],
      ["client", "obscur-remaster-as4b"],
    ],
  });
  const outcomes = await Promise.all(urls.map(async (url) => {
    try {
      return await publishToRelay(url, event, factory);
    } catch {
      return false;
    }
  }));
  const successCount = outcomes.filter(Boolean).length;
  return {
    ok: successCount > 0,
    eventId: event.id,
    successCount,
    totalRelays: urls.length,
    error: successCount > 0 ? undefined : "relay_publish_failed",
  };
};

export const fetchLatestAccountStateFromRelays = async (params: Readonly<{
  publicKeyHex: string;
  relayUrls: ReadonlyArray<string>;
  socketFactory?: SocketFactory;
  timeoutMs?: number;
}>): Promise<AccountStateRelayFetchResult> => {
  const urls = [...new Set(params.relayUrls.map((u) => u.trim()).filter(Boolean))];
  const author = params.publicKeyHex.trim().toLowerCase();
  if (!author || urls.length === 0) {
    return { ok: false, error: "relay_fetch_params_required" };
  }
  const factory = params.socketFactory ?? ((url: string) => new WebSocket(url));
  const timeoutMs = params.timeoutMs ?? 8_000;
  /** Mutable box — assignments inside socket callbacks are not visible to TS control-flow. */
  const bestBox: {
    current: { id: string; created_at: number; content: string } | null;
  } = { current: null };

  await Promise.all(urls.map(async (url) => {
    let socket: WebSocket;
    try {
      socket = await openSocket(url, factory, timeoutMs);
    } catch {
      return;
    }
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) {
          return;
        }
        done = true;
        try {
          socket.close();
        } catch {
          // ignore
        }
        resolve();
      };
      const timer = setTimeout(finish, timeoutMs);
      const subId = `as4b-${author.slice(0, 8)}`;
      socket.addEventListener("message", (raw) => {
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
            id?: string;
            kind?: number;
            pubkey?: string;
            created_at?: number;
            content?: string;
            tags?: ReadonlyArray<ReadonlyArray<string>>;
          };
          if (!event || event.kind !== ACCOUNT_SPINE_SYNC_RELAY_KIND) {
            return;
          }
          if ((event.pubkey ?? "").toLowerCase() !== author) {
            return;
          }
          const dTag = (event.tags ?? []).find((tag) => tag[0] === "d");
          if ((dTag?.[1] ?? "") !== ACCOUNT_SPINE_SYNC_RELAY_D_TAG) {
            return;
          }
          const content = (event.content ?? "").trim();
          const id = (event.id ?? "").trim();
          const created = event.created_at ?? 0;
          if (!content || !id) {
            return;
          }
          if (!bestBox.current || created > bestBox.current.created_at) {
            bestBox.current = { id, created_at: created, content };
          }
        } catch {
          // ignore
        }
      });
      try {
        socket.send(JSON.stringify([
          "REQ",
          subId,
          {
            kinds: [ACCOUNT_SPINE_SYNC_RELAY_KIND],
            authors: [author],
            "#d": [ACCOUNT_SPINE_SYNC_RELAY_D_TAG],
            limit: 3,
          },
        ]));
      } catch {
        clearTimeout(timer);
        finish();
      }
    });
  }));

  const best = bestBox.current;
  if (!best) {
    return { ok: false, error: "no_relay_account_state" };
  }
  return {
    ok: true,
    sealedEnvelopeJson: best.content,
    eventId: best.id,
  };
};
