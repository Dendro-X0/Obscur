/**
 * Native dual_profile Gate B — AS4b account-state relay bus (headless).
 * Peer A publishes sealed account-state (kind 30078); peer B fetches latest
 * for the same pubkey over a shared in-memory relay — no Soft attach · no ENV.
 * Soft L3 invent false · Continuity/Tor invent false · gaClaimable false · claimable false.
 */
import { describe, expect, it } from "vitest";
import { derivePublicKeyHex } from "@dweb/crypto/derive-public-key-hex";
import { generatePrivateKeyHex } from "@dweb/crypto/generate-private-key-hex";
import {
  ACCOUNT_SPINE_SYNC_RELAY_D_TAG,
  ACCOUNT_SPINE_SYNC_RELAY_KIND,
  fetchLatestAccountStateFromRelays,
  publishAccountStateToRelays,
} from "./account-state-relay";

type StoredEvent = Readonly<{
  id: string;
  kind: number;
  pubkey: string;
  created_at: number;
  content: string;
  tags: ReadonlyArray<ReadonlyArray<string>>;
}>;

type WsListener = (event: { data?: string }) => void;

/** Minimal Nostr-shaped relay shared by peer A publish + peer B fetch. */
const createMemoryRelaySocketFactory = (): ((url: string) => WebSocket) => {
  const store: StoredEvent[] = [];

  class MemoryRelaySocket {
    readyState = 0;
    readonly url: string;
    private readonly listeners = new Map<string, Set<WsListener>>();

    constructor(url: string) {
      this.url = url;
      queueMicrotask(() => {
        this.readyState = 1;
        this.emit("open", {});
      });
    }

    addEventListener(type: string, handler: WsListener): void {
      const set = this.listeners.get(type) ?? new Set<WsListener>();
      set.add(handler);
      this.listeners.set(type, set);
    }

    removeEventListener(type: string, handler: WsListener): void {
      this.listeners.get(type)?.delete(handler);
    }

    send(raw: string): void {
      let parsed: unknown;
      try {
        parsed = JSON.parse(raw);
      } catch {
        return;
      }
      if (!Array.isArray(parsed) || parsed.length < 2) {
        return;
      }
      if (parsed[0] === "EVENT") {
        const event = parsed[1] as StoredEvent;
        if (event?.id && event.content) {
          store.push(event);
        }
        queueMicrotask(() => {
          this.emit("message", {
            data: JSON.stringify(["OK", event?.id ?? "", true, ""]),
          });
        });
        return;
      }
      if (parsed[0] === "REQ") {
        const subId = String(parsed[1] ?? "");
        const filter = (parsed[2] ?? {}) as Readonly<{
          kinds?: ReadonlyArray<number>;
          authors?: ReadonlyArray<string>;
          "#d"?: ReadonlyArray<string>;
          limit?: number;
        }>;
        const authors = new Set(
          (filter.authors ?? []).map((a) => a.trim().toLowerCase()),
        );
        const kinds = new Set(filter.kinds ?? []);
        const dTags = new Set(filter["#d"] ?? []);
        const limit = filter.limit ?? 3;
        const matched = store
          .filter((event) => {
            if (kinds.size > 0 && !kinds.has(event.kind)) {
              return false;
            }
            if (authors.size > 0 && !authors.has(event.pubkey.toLowerCase())) {
              return false;
            }
            if (dTags.size > 0) {
              const d = (event.tags ?? []).find((tag) => tag[0] === "d")?.[1];
              if (!d || !dTags.has(d)) {
                return false;
              }
            }
            return true;
          })
          .sort((a, b) => b.created_at - a.created_at)
          .slice(0, limit);
        queueMicrotask(() => {
          for (const event of matched) {
            this.emit("message", {
              data: JSON.stringify(["EVENT", subId, event]),
            });
          }
          this.emit("message", {
            data: JSON.stringify(["EOSE", subId]),
          });
        });
      }
    }

    close(): void {
      this.readyState = 3;
    }

    private emit(type: string, event: { data?: string }): void {
      for (const handler of this.listeners.get(type) ?? []) {
        handler(event);
      }
    }
  }

  return (url: string) => new MemoryRelaySocket(url) as unknown as WebSocket;
};

describe("AS4b account-state relay native dual bus (HLV Gate B)", () => {
  it("A publishes sealed account-state · B fetches without Soft attach", async () => {
    const privateKeyHex = generatePrivateKeyHex();
    const publicKeyHex = derivePublicKeyHex(privateKeyHex);
    const sealed =
      `{"format":"obscur-as4b-dual-bus-v1","pubkey":"${publicKeyHex}","at":${Date.now()}}`;
    const relayUrl = "ws://as4b-dual-bus.local/";
    const socketFactory = createMemoryRelaySocketFactory();

    const published = await publishAccountStateToRelays({
      privateKeyHex,
      sealedEnvelopeJson: sealed,
      relayUrls: [relayUrl],
      socketFactory,
    });
    expect(published.ok).toBe(true);
    expect(published.successCount).toBe(1);
    expect(published.eventId).toBeTruthy();

    // Peer B — independent fetch over the same shared bus (empty local mirror).
    const fetched = await fetchLatestAccountStateFromRelays({
      publicKeyHex,
      relayUrls: [relayUrl],
      socketFactory,
      timeoutMs: 2_000,
    });
    expect(fetched.ok).toBe(true);
    expect(fetched.sealedEnvelopeJson).toBe(sealed);
    expect(fetched.eventId).toBe(published.eventId);
    expect(ACCOUNT_SPINE_SYNC_RELAY_KIND).toBe(30078);
    expect(ACCOUNT_SPINE_SYNC_RELAY_D_TAG).toBe("obscur-account-state-v1");
  });

  it("B does not invent sealed state when A never published", async () => {
    const privateKeyHex = generatePrivateKeyHex();
    const publicKeyHex = derivePublicKeyHex(privateKeyHex);
    const socketFactory = createMemoryRelaySocketFactory();
    const fetched = await fetchLatestAccountStateFromRelays({
      publicKeyHex,
      relayUrls: ["ws://as4b-dual-bus-empty.local/"],
      socketFactory,
      timeoutMs: 500,
    });
    expect(fetched.ok).toBe(false);
    expect(fetched.error).toBe("no_relay_account_state");
  });
});
