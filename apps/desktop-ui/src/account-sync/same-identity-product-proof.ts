/**
 * Same-identity dual-device product path (L1 composed).
 * Continuity sealed A→B (same pubkey) then AS4b kind 30078 publish→fetch on that identity.
 * Continuity A→B + AS4b · named remote sync Pass parent · ≠ Continuity Pass invent · ≠ Soft L3
 */

import { ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE } from "../account-spine-sync-as4";

import { encryptPrivateKeyHex } from "@dweb/crypto/encrypt-private-key-hex";
import { derivePublicKeyHex } from "@dweb/crypto/derive-public-key-hex";
import { generatePrivateKeyHex } from "@dweb/crypto/generate-private-key-hex";
import type { ViteIdentityRecord } from "../auth/vite-passphrase-device-unlock";
import type { ContinuityM1PeerTrust } from "../continuity/continuity-m1-snapshot";
import { createViteContinuityPorts } from "../continuity/vite-continuity-ports";
import {
  fetchLatestAccountStateFromRelays,
  publishAccountStateToRelays,
} from "./account-state-relay";

export type SameIdentityProductMatrix = Readonly<{
  continuityExportA: boolean;
  continuityImportB: boolean;
  pubkeyRestoredOnB: boolean;
  peerTrustRestoredOnB: boolean;
  accountStatePublishA: boolean;
  accountStateFetchB: boolean;
  sealedRoundTrip: boolean;
}>;

export type SameIdentityProductProofResult = Readonly<{
  ok: boolean;
  sameIdentityProductProof: boolean;
  claimable: boolean;
  remoteSyncPassInvent: false;
  continuityPassInvent: false;
  publicKeyHex: string;
  matrix: SameIdentityProductMatrix;
  reason: string;
}>;

type MemStore = {
  identity: ViteIdentityRecord | null;
  peerTrust: ContinuityM1PeerTrust;
};

type StoredEvent = Readonly<{
  id: string;
  kind: number;
  pubkey: string;
  created_at: number;
  content: string;
  tags: ReadonlyArray<ReadonlyArray<string>>;
}>;

type WsListener = (event: { data?: string }) => void;

/** Minimal Nostr-shaped relay shared by publish + fetch (headless · no Soft). */
export const createSameIdentityMemoryRelaySocketFactory = (): ((
  url: string,
) => WebSocket) => {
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

const emptyPeerTrust = (): ContinuityM1PeerTrust => ({
  acceptedPeers: [],
  mutedPeers: [],
});

const makeContinuityPorts = (profileId: string, store: MemStore) => (
  createViteContinuityPorts({
    profileId,
    downloadOnExport: false,
    readIdentityRecord: () => store.identity,
    readPeerTrust: () => store.peerTrust,
    writeIdentityRecord: (_id, record) => {
      store.identity = record;
    },
    writePeerTrust: (_pk, peerTrust) => {
      store.peerTrust = peerTrust;
    },
    readHomeSession: () => null,
  })
);

/**
 * Prove Continuity sealed restore onto wiped B, then AS4b bus fetch for that same pubkey.
 * Does not stamp claimable / remote sync Pass / Continuity Pass.
 */
export const runSameIdentityProductProof = async (params?: Readonly<{
  devicePassphrase?: string;
  continuityPassphrase?: string;
  acceptedPeer?: string;
}>): Promise<SameIdentityProductProofResult> => {
  const devicePassphrase = params?.devicePassphrase ?? "si-device-pass";
  const continuityPassphrase = params?.continuityPassphrase ?? "si-continuity-pass";
  const acceptedPeer = params?.acceptedPeer ?? "peer-trusted-si-1";

  const privateKeyHex = generatePrivateKeyHex();
  const publicKeyHex = derivePublicKeyHex(privateKeyHex);
  const encryptedPrivateKey = await encryptPrivateKeyHex({
    privateKeyHex,
    passphrase: devicePassphrase,
  });

  const storeA: MemStore = {
    identity: {
      encryptedPrivateKey,
      publicKeyHex,
      username: "si-device-a",
    },
    peerTrust: {
      acceptedPeers: [acceptedPeer],
      mutedPeers: [],
    },
  };
  const portsA = makeContinuityPorts("si-device-a", storeA);

  // Mutable scratch — freeze into SameIdentityProductMatrix on return.
  const scratch = {
    continuityExportA: false,
    continuityImportB: false,
    pubkeyRestoredOnB: false,
    peerTrustRestoredOnB: false,
    accountStatePublishA: false,
    accountStateFetchB: false,
    sealedRoundTrip: false,
  };

  const exported = await portsA.exportSealedSnapshot({
    continuityPassphrase,
    devicePassphrase,
  });
  scratch.continuityExportA = exported.ok === true && Boolean(exported.serialized);
  if (!scratch.continuityExportA || !exported.serialized) {
    const matrix: SameIdentityProductMatrix = { ...scratch };
    return {
      ok: false,
      sameIdentityProductProof: false,
      claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
      remoteSyncPassInvent: false,
      continuityPassInvent: false,
      publicKeyHex,
      matrix,
      reason: exported.error ?? "Device A Continuity export failed",
    };
  }

  const storeB: MemStore = { identity: null, peerTrust: emptyPeerTrust() };
  const portsB = makeContinuityPorts("si-device-b", storeB);
  const imported = await portsB.importSealedSnapshot(exported.serialized, {
    continuityPassphrase,
  });
  scratch.continuityImportB = imported.ok === true;
  scratch.pubkeyRestoredOnB = storeB.identity?.publicKeyHex === publicKeyHex;
  scratch.peerTrustRestoredOnB = storeB.peerTrust.acceptedPeers.includes(acceptedPeer);

  if (!scratch.continuityImportB || !scratch.pubkeyRestoredOnB) {
    const matrix: SameIdentityProductMatrix = { ...scratch };
    return {
      ok: false,
      sameIdentityProductProof: false,
      claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
      remoteSyncPassInvent: false,
      continuityPassInvent: false,
      publicKeyHex,
      matrix,
      reason: imported.error ?? "Device B Continuity import / pubkey restore failed",
    };
  }

  const relayUrl = "ws://as4b-same-identity.local/";
  const socketFactory = createSameIdentityMemoryRelaySocketFactory();
  const sealedForBus = exported.serialized;

  const published = await publishAccountStateToRelays({
    privateKeyHex,
    sealedEnvelopeJson: sealedForBus,
    relayUrls: [relayUrl],
    socketFactory,
  });
  scratch.accountStatePublishA = published.ok === true;

  const restoredPubkey = storeB.identity?.publicKeyHex ?? "";
  const fetched = await fetchLatestAccountStateFromRelays({
    publicKeyHex: restoredPubkey,
    relayUrls: [relayUrl],
    socketFactory,
    timeoutMs: 2_000,
  });
  scratch.accountStateFetchB = fetched.ok === true;
  scratch.sealedRoundTrip = fetched.sealedEnvelopeJson === sealedForBus
    && fetched.eventId === published.eventId;

  const matrix: SameIdentityProductMatrix = { ...scratch };
  const ok = (
    matrix.continuityExportA
    && matrix.continuityImportB
    && matrix.pubkeyRestoredOnB
    && matrix.peerTrustRestoredOnB
    && matrix.accountStatePublishA
    && matrix.accountStateFetchB
    && matrix.sealedRoundTrip
  );

  return {
    ok,
    sameIdentityProductProof: ok,
    claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
    remoteSyncPassInvent: false,
    continuityPassInvent: false,
    publicKeyHex,
    matrix,
    reason: ok
      ? "Same-identity Continuity A→B + AS4b bus fetch Landed · remote sync Pass named · claimable true"
      : "Same-identity product path incomplete",
  };
};
