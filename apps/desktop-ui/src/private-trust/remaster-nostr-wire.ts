/**
 * Remaster Obscur-Nostr public-relay wire (browser WebSocket).
 * Publish EVENT + REQ subscribe for kind-4 DMs · ≠ MessagingProvider · Soft L3 invent false.
 */

import {
  buildObscurNostrDmEvent,
  type ObscurNostrSignedEventLike,
} from "@obscur/protocol-nostr";
import { remasterNip04Decrypt, remasterNostrDmCryptoPort } from "./remaster-nostr-crypto";

export type RemasterNostrInboundDm = Readonly<{
  fromPeerId: string;
  toPeerId: string;
  body: string;
  eventId: string;
  sentAtUnixMs: number;
}>;

export type RemasterNostrPublishResult = Readonly<{
  ok: boolean;
  eventId?: string;
  successCount: number;
  totalRelays: number;
  error?: string;
}>;

export type RemasterNostrWire = Readonly<{
  publishDm: (params: Readonly<{
    senderPubkey: string;
    senderPrivateKeyHex: string;
    recipientPubkey: string;
    body: string;
    relayUrls: ReadonlyArray<string>;
  }>) => Promise<RemasterNostrPublishResult>;
  subscribeInbound: (params: Readonly<{
    selfPubkey: string;
    selfPrivateKeyHex: string;
    relayUrls: ReadonlyArray<string>;
    onInbound: (message: RemasterNostrInboundDm) => void;
  }>) => () => void;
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
  event: ObscurNostrSignedEventLike,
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
        // ignore malformed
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

export const createRemasterNostrWire = (params?: Readonly<{
  socketFactory?: SocketFactory;
}>): RemasterNostrWire => {
  const factory = params?.socketFactory
    ?? ((url: string) => new WebSocket(url));

  return {
    publishDm: async ({
      senderPubkey,
      senderPrivateKeyHex,
      recipientPubkey,
      body,
      relayUrls,
    }) => {
      const peer = recipientPubkey.trim().toLowerCase();
      const self = senderPubkey.trim().toLowerCase();
      const sk = senderPrivateKeyHex.trim().toLowerCase();
      const plaintext = body.trim();
      const urls = [...new Set(relayUrls.map((u) => u.trim()).filter(Boolean))];
      if (!peer || !self || !sk || !plaintext) {
        return { ok: false, successCount: 0, totalRelays: 0, error: "nostr_send_params_required" };
      }
      if (urls.length === 0) {
        return { ok: false, successCount: 0, totalRelays: 0, error: "nostr_relays_required" };
      }
      const built = await buildObscurNostrDmEvent({
        format: "nip04",
        plaintext,
        recipientPubkey: peer,
        senderPubkey: self,
        senderPrivateKeyHex: sk,
        tags: [["p", peer]],
      }, remasterNostrDmCryptoPort);

      const outcomes = await Promise.all(urls.map(async (url) => {
        try {
          return await publishToRelay(url, built.signedEvent, factory);
        } catch {
          return false;
        }
      }));
      const successCount = outcomes.filter(Boolean).length;
      return {
        ok: successCount > 0,
        eventId: built.canonicalEventId,
        successCount,
        totalRelays: urls.length,
        error: successCount > 0 ? undefined : "nostr_publish_failed",
      };
    },

    subscribeInbound: ({
      selfPubkey,
      selfPrivateKeyHex,
      relayUrls,
      onInbound,
    }) => {
      const self = selfPubkey.trim().toLowerCase();
      const sk = selfPrivateKeyHex.trim().toLowerCase();
      const urls = [...new Set(relayUrls.map((u) => u.trim()).filter(Boolean))];
      if (!self || !sk || urls.length === 0) {
        return () => undefined;
      }

      const sockets: WebSocket[] = [];
      const seen = new Set<string>();
      let closed = false;

      const handleEvent = (event: ObscurNostrSignedEventLike) => {
        if (closed || event.kind !== 4) {
          return;
        }
        const eventId = (event.id ?? "").trim().toLowerCase();
        if (!eventId || seen.has(eventId)) {
          return;
        }
        const fromPeerId = (event.pubkey ?? "").trim().toLowerCase();
        if (!fromPeerId || fromPeerId === self) {
          return;
        }
        const pTags = (event.tags ?? []).filter((tag) => tag[0] === "p");
        const addressed = pTags.some((tag) => (tag[1] ?? "").trim().toLowerCase() === self);
        if (!addressed) {
          return;
        }
        seen.add(eventId);
        if (seen.size > 4_000) {
          seen.clear();
        }
        void remasterNip04Decrypt({
          recipientPrivateKeyHex: sk,
          senderPublicKeyHex: fromPeerId,
          payload: event.content,
        }).then((body) => {
          if (closed || !body.trim()) {
            return;
          }
          onInbound({
            fromPeerId,
            toPeerId: self,
            body: body.trim(),
            eventId,
            sentAtUnixMs: (event.created_at || 0) * 1000 || Date.now(),
          });
        }).catch(() => undefined);
      };

      for (const url of urls) {
        void openSocket(url, factory).then((socket) => {
          if (closed) {
            try {
              socket.close();
            } catch {
              // ignore
            }
            return;
          }
          sockets.push(socket);
          const subId = `obscur-dm-${self.slice(0, 8)}`;
          socket.addEventListener("message", (raw) => {
            try {
              const parsed = JSON.parse(String(raw.data)) as unknown;
              if (!Array.isArray(parsed) || parsed[0] !== "EVENT") {
                return;
              }
              const event = parsed[2] as ObscurNostrSignedEventLike | undefined;
              if (event && typeof event === "object") {
                handleEvent(event);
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
                kinds: [4],
                "#p": [self],
                limit: 50,
              },
            ]));
          } catch {
            // ignore
          }
        }).catch(() => undefined);
      }

      return () => {
        closed = true;
        for (const socket of sockets) {
          try {
            socket.close();
          } catch {
            // ignore
          }
        }
        sockets.length = 0;
      };
    },
  };
};
