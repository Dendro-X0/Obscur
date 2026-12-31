/**
 * G4 DHT swarm CAS (lab) — XOR provider lookup → CasBlobTransport.
 * ≠ production DHT / libp2p / NAT · no @/app/features.
 */

import type { CasBlobOfferFn, CasBlobTransport } from "./cas-blob-ports";

export type DhtNodeId = string;

export type DhtCasPeer = Readonly<{
  nodeId: DhtNodeId;
  offer: CasBlobOfferFn;
}>;

export type DhtCasSwarm = Readonly<{
  join: (peer: DhtCasPeer) => void;
  announce: (nodeId: DhtNodeId, contentHash: string) => boolean;
  findProviders: (contentHash: string, fromNodeId?: DhtNodeId) => ReadonlyArray<DhtNodeId>;
  asTransport: (requesterNodeId: DhtNodeId) => CasBlobTransport;
  peerCount: () => number;
}>;

const normalizeHash = (value: string): string => value.trim().toLowerCase();

const normalizeNodeId = (value: string): string => {
  const id = value.trim().toLowerCase();
  if (!/^[a-f0-9]{8,128}$/.test(id)) {
    throw new Error(`invalid DHT node id: ${value}`);
  }
  return id;
};

/** XOR distance over equal-length hex (pad shorter with leading zeros). */
export const xorDistanceHex = (a: string, b: string): bigint => {
  const left = normalizeNodeId(a);
  const right = normalizeNodeId(b);
  const width = Math.max(left.length, right.length);
  const pad = (hex: string) => hex.padStart(width, "0");
  return BigInt(`0x${pad(left)}`) ^ BigInt(`0x${pad(right)}`);
};

/**
 * Lab DHT swarm — provider records + XOR-closest peer walk.
 * Not a network stack; injectable CasBlobTransport only.
 */
export const createLabDhtCasSwarm = (params?: Readonly<{
  /** Max providers returned per FIND (default 3). */
  providerLimit?: number;
}>): DhtCasSwarm => {
  const providerLimit = Math.max(1, params?.providerLimit ?? 3);
  const peers = new Map<DhtNodeId, CasBlobOfferFn>();
  /** contentHash → announcing node ids */
  const providers = new Map<string, Set<DhtNodeId>>();

  const join = (peer: DhtCasPeer): void => {
    const nodeId = normalizeNodeId(peer.nodeId);
    peers.set(nodeId, peer.offer);
  };

  const announce = (nodeId: DhtNodeId, contentHash: string): boolean => {
    const id = normalizeNodeId(nodeId);
    const hash = normalizeHash(contentHash);
    if (!peers.has(id) || !hash || !/^[a-f0-9]{16,128}$/.test(hash)) {
      return false;
    }
    const set = providers.get(hash) ?? new Set<DhtNodeId>();
    set.add(id);
    providers.set(hash, set);
    return true;
  };

  const findProviders = (
    contentHash: string,
    fromNodeId?: DhtNodeId,
  ): ReadonlyArray<DhtNodeId> => {
    const hash = normalizeHash(contentHash);
    const announced = [...(providers.get(hash) ?? new Set())];
    if (announced.length === 0) {
      return [];
    }
    if (!fromNodeId) {
      return announced.slice(0, providerLimit);
    }
    const origin = normalizeNodeId(fromNodeId);
    return [...announced]
      .sort((a, b) => {
        const da = xorDistanceHex(origin, a);
        const db = xorDistanceHex(origin, b);
        if (da === db) {
          return a.localeCompare(b);
        }
        return da < db ? -1 : 1;
      })
      .slice(0, providerLimit);
  };

  const asTransport = (requesterNodeId: DhtNodeId): CasBlobTransport => {
    const requester = normalizeNodeId(requesterNodeId);
    return {
      requestBlob: async (contentHash) => {
        const hash = normalizeHash(contentHash);
        if (!hash) {
          return null;
        }
        const providerIds = findProviders(hash, requester);
        for (const providerId of providerIds) {
          if (providerId === requester) {
            continue;
          }
          const offer = peers.get(providerId);
          if (!offer) {
            continue;
          }
          const bytes = await offer(hash);
          if (bytes && bytes.byteLength > 0) {
            return bytes;
          }
        }
        return null;
      },
    };
  };

  return {
    join,
    announce,
    findProviders,
    asTransport,
    peerCount: () => peers.size,
  };
};
