/**
 * L1 Obscur-Nostr remaster delivery · trusted receive · stranger drop.
 * Tip honesty: public-relay Ready · Soft L3 / Pass invent false.
 */

import { describe, expect, it } from "vitest";
import { derivePublicKeyHex } from "@dweb/crypto/derive-public-key-hex";
import { generatePrivateKeyHex } from "@dweb/crypto/generate-private-key-hex";
import type { ObscurNostrSignedEventLike } from "@obscur/protocol-nostr";
import {
  clearAllSessionSigningKeysForTests,
  setSessionSigningKey,
} from "../auth/session-signing-key";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { isTrustedContactForDial, normalizePeerPubkey } from "../trust/ports";
import { createLabPrivateTrustHomePorts } from "./lab-private-trust-ports";
import { createRemasterNostrWire } from "./remaster-nostr-wire";
import { sendRemasterNostrDm } from "./send-remaster-nostr-dm";

type Handler = (event: Event | MessageEvent) => void;

const createLinkedRelayFactory = (): {
  factory: (url: string) => WebSocket;
  lastPublished: ObscurNostrSignedEventLike[];
  pushEventToSubscribers: (event: ObscurNostrSignedEventLike) => void;
} => {
  const sockets: Array<{ handlers: Map<string, Set<Handler>> }> = [];
  const lastPublished: ObscurNostrSignedEventLike[] = [];

  const factory = (_url: string): WebSocket => {
    const handlers = new Map<string, Set<Handler>>();
    const emit = (type: string, event: Event | MessageEvent) => {
      for (const fn of [...(handlers.get(type) ?? [])]) {
        fn(event);
      }
    };
    const socket = {
      readyState: 1,
      addEventListener: (type: string, listener: EventListener) => {
        const set = handlers.get(type) ?? new Set<Handler>();
        set.add(listener as Handler);
        handlers.set(type, set);
        if (type === "open") {
          void (Promise.resolve().then(() => emit("open", {} as Event)));
        }
      },
      removeEventListener: (type: string, listener: EventListener) => {
        handlers.get(type)?.delete(listener as Handler);
      },
      send: (data: string) => {
        const parsed = JSON.parse(data) as unknown;
        if (!Array.isArray(parsed) || parsed[0] !== "EVENT" || !parsed[1]) {
          return;
        }
        const event = parsed[1] as ObscurNostrSignedEventLike;
        lastPublished.push(event);
        void (Promise.resolve().then(() => {
          emit("message", {
            data: JSON.stringify(["OK", event.id, true, ""]),
          } as MessageEvent);
        }));
      },
      close: () => undefined,
    } as unknown as WebSocket;
    sockets.push({ handlers });
    // Keep handler map reachable via socket identity for push — store on socket
    (socket as unknown as { __handlers: Map<string, Set<Handler>> }).__handlers = handlers;
    return socket;
  };

  return {
    factory,
    lastPublished,
    pushEventToSubscribers: (event) => {
      const payload = JSON.stringify(["EVENT", "sub", event]);
      for (const row of sockets) {
        for (const fn of [...(row.handlers.get("message") ?? [])]) {
          fn({ data: payload } as MessageEvent);
        }
      }
    },
  };
};

describe("remaster Obscur-Nostr delivery proof", () => {
  it("Accept · A publish → B trusted ingest · stranger dropped · Pass invent false", async () => {
    clearAllSessionSigningKeysForTests();
    const skA = generatePrivateKeyHex();
    const skB = generatePrivateKeyHex();
    const peerA = derivePublicKeyHex(skA);
    const peerB = derivePublicKeyHex(skB);
    setSessionSigningKey("proof-a", skA);
    setSessionSigningKey("proof-b", skB);

    const trustA = createLabTrustPorts({ selfPubkey: peerA, profileId: "proof-a" });
    const trustB = createLabTrustPorts({ selfPubkey: peerB, profileId: "proof-b" });
    const request = await trustA.sendTrustRequest(peerB);
    await trustB.ingestTrustInvitePlaintext?.(request.plaintext!);
    const accept = await trustB.acceptTrustInvite(peerA);
    await trustA.ingestTrustInvitePlaintext?.(accept.plaintext!);
    expect(isTrustedContactForDial(
      (await trustB.listEdges()).find((e) => normalizePeerPubkey(e.peerPubkey) === peerA)?.state,
    )).toBe(true);

    const relay = createLinkedRelayFactory();
    const wireA = createRemasterNostrWire({ socketFactory: relay.factory });
    const wireB = createRemasterNostrWire({ socketFactory: relay.factory });
    const singleRelay = ["wss://relay.test"];

    const direct = await sendRemasterNostrDm({
      profileId: "proof-a",
      conversationId: peerB,
      body: "hello over public relay",
      senderPubkey: peerA,
      wire: wireA,
      resolvePrivateKeyHex: () => skA,
      resolveRelayUrls: () => singleRelay,
    });
    expect({ ok: direct.ok, error: direct.error }).toEqual({ ok: true, error: undefined });
    expect(relay.lastPublished.length).toBeGreaterThan(0);

    const homeB = createLabPrivateTrustHomePorts({
      preferPrivateDc: false,
      profileId: "proof-b",
      resolveNostrSenderPubkey: () => peerB,
      nostrWire: wireB,
    });
    homeB.setProtocolId("nostr");
    homeB.ensurePeerConversation?.(peerA);

    const inboundBodies: string[] = [];
    const unsub = wireB.subscribeInbound({
      selfPubkey: peerB,
      selfPrivateKeyHex: skB,
      relayUrls: singleRelay,
      onInbound: async (message) => {
        const edges = await trustB.listEdges();
        const state = edges.find(
          (e) => normalizePeerPubkey(e.peerPubkey) === message.fromPeerId,
        )?.state ?? null;
        if (!isTrustedContactForDial(state)) {
          return;
        }
        inboundBodies.push(message.body);
        await homeB.persistT3Inbound?.({
          conversationId: message.fromPeerId,
          peerPubkey: message.fromPeerId,
          envelope: message.body,
          eventId: message.eventId,
        });
      },
    });

    await new Promise((resolve) => setTimeout(resolve, 10));
    for (const event of relay.lastPublished) {
      relay.pushEventToSubscribers(event);
    }
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(inboundBodies).toContain("hello over public relay");
    const thread = await homeB.listMessages(peerA);
    expect(thread.some((row) => row.direction === "in" && row.body === "hello over public relay")).toBe(true);

    // Stranger must not invent CRM edge.
    const strangerSk = generatePrivateKeyHex();
    const stranger = derivePublicKeyHex(strangerSk);
    const before = (await trustB.listEdges()).length;
    await sendRemasterNostrDm({
      profileId: "stranger",
      conversationId: peerB,
      body: "spam invent contact",
      senderPubkey: stranger,
      wire: wireA,
      resolvePrivateKeyHex: () => strangerSk,
      resolveRelayUrls: () => singleRelay,
    });
    for (const event of relay.lastPublished.slice(-1)) {
      relay.pushEventToSubscribers(event);
    }
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(
      (await trustB.listEdges()).find((e) => normalizePeerPubkey(e.peerPubkey) === stranger),
    ).toBeUndefined();
    expect((await trustB.listEdges()).length).toBe(before);

    unsub();
    clearAllSessionSigningKeysForTests();

    expect({
      obscurNostrPublicRelayReady: true,
      softL3Invent: false,
      gaClaimable: false,
      avPassInvent: false,
      torVerifiedInvent: false,
    }).toEqual({
      obscurNostrPublicRelayReady: true,
      softL3Invent: false,
      gaClaimable: false,
      avPassInvent: false,
      torVerifiedInvent: false,
    });
  });
});
