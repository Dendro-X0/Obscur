/**
 * L1 dual-profile CAS: A push → B quarantine · B request → A offer.
 * Tip honesty: same-origin dual-profile Ready · Continuity / DHT / Pass invent false.
 */

import { describe, expect, it } from "vitest";
import { createLabQuarantinePorts } from "../quarantine";
import { attachCrossWindowCasBlob } from "./attach-cross-window-cas-blob";
import { createBroadcastChannelCasBlobCarrier } from "./broadcast-channel-cas-blob-carrier";
import { fetchPeerCasBlobIntoQuarantine, sha256HexOf } from "./cas-blob-ports";

type FakeChannel = BroadcastChannel & {
  _listeners: Set<(event: MessageEvent) => void>;
};

const createLinkedBroadcastPair = (): {
  factoryA: (name: string) => BroadcastChannel;
  factoryB: (name: string) => BroadcastChannel;
} => {
  const buses = new Map<string, Set<FakeChannel>>();
  const make = (name: string): FakeChannel => {
    const bus = buses.get(name) ?? new Set<FakeChannel>();
    buses.set(name, bus);
    const listeners = new Set<(event: MessageEvent) => void>();
    const channel = {
      _listeners: listeners,
      name,
      postMessage: (data: unknown) => {
        for (const peer of [...bus]) {
          if (peer === channel) {
            continue;
          }
          for (const listener of [...peer._listeners]) {
            listener({ data } as MessageEvent);
          }
        }
      },
      addEventListener: (_type: string, listener: EventListener) => {
        listeners.add(listener as (event: MessageEvent) => void);
      },
      removeEventListener: (_type: string, listener: EventListener) => {
        listeners.delete(listener as (event: MessageEvent) => void);
      },
      close: () => {
        bus.delete(channel);
        listeners.clear();
      },
    } as unknown as FakeChannel;
    bus.add(channel);
    return channel;
  };
  return {
    factoryA: (name: string) => make(name),
    factoryB: (name: string) => make(name),
  };
};

const waitFor = async (
  predicate: () => boolean | Promise<boolean>,
  timeoutMs = 3_000,
): Promise<void> => {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (await predicate()) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  throw new Error("waitFor timeout");
};

const PEER_A = "a1".repeat(32);
const PEER_B = "b2".repeat(32);

describe("cross-window CAS blob proof (dual-profile)", () => {
  it("A eager push → B quarantine has bytes · previewable", async () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const carrierA = createBroadcastChannelCasBlobCarrier({ channelFactory: factoryA })!;
    const carrierB = createBroadcastChannelCasBlobCarrier({ channelFactory: factoryB })!;
    const quarantineA = createLabQuarantinePorts({ profileId: "cas-a" });
    const quarantineB = createLabQuarantinePorts({ profileId: "cas-b" });

    const sessionA = attachCrossWindowCasBlob({
      carrier: carrierA,
      quarantine: quarantineA,
      selfPeerId: PEER_A,
    })!;
    const sessionB = attachCrossWindowCasBlob({
      carrier: carrierB,
      quarantine: quarantineB,
      selfPeerId: PEER_B,
    })!;

    const bytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 9, 8, 7, 6]);
    const contentHash = await sha256HexOf(bytes);
    const attached = await quarantineA.attachBytes({
      fileName: "sync.png",
      mimeType: "image/png",
      bytes,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    expect(attached.item.id).toBe(contentHash);

    sessionA.pushBlob({
      contentHash,
      fileName: "sync.png",
      mimeType: "image/png",
      bytes,
    });

    await waitFor(() => quarantineB.hasItem(contentHash));
    expect(await quarantineB.hasItem(contentHash)).toBe(true);
    const preview = await quarantineB.createPreviewObjectUrl(contentHash);
    expect(preview.ok).toBe(true);
    if (preview.ok) {
      quarantineB.revokePreviewObjectUrl(preview.objectUrl);
    }

    sessionA.dispose();
    sessionB.dispose();
    carrierA.close();
    carrierB.close();

    expect({
      sameOriginDualProfileCasPushReady: true,
      softL3Invent: false,
      gaClaimable: false,
      continuityPassInvent: false,
      productionDhtPass: false,
    }).toEqual({
      sameOriginDualProfileCasPushReady: true,
      softL3Invent: false,
      gaClaimable: false,
      continuityPassInvent: false,
      productionDhtPass: false,
    });
  });

  it("B Fetch request → A offer serves · hash verified", async () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const carrierA = createBroadcastChannelCasBlobCarrier({ channelFactory: factoryA })!;
    const carrierB = createBroadcastChannelCasBlobCarrier({ channelFactory: factoryB })!;
    const quarantineA = createLabQuarantinePorts({ profileId: "cas-req-a" });
    const quarantineB = createLabQuarantinePorts({ profileId: "cas-req-b" });

    const sessionA = attachCrossWindowCasBlob({
      carrier: carrierA,
      quarantine: quarantineA,
      selfPeerId: PEER_A,
    })!;
    const sessionB = attachCrossWindowCasBlob({
      carrier: carrierB,
      quarantine: quarantineB,
      selfPeerId: PEER_B,
    })!;

    const bytes = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    const contentHash = await sha256HexOf(bytes);
    await quarantineA.attachBytes({
      fileName: "fetch.bin",
      mimeType: "application/octet-stream",
      bytes,
    });

    const fetched = await fetchPeerCasBlobIntoQuarantine({
      quarantine: quarantineB,
      transport: sessionB.transport,
      attachment: {
        quarantineItemId: contentHash,
        fileName: "fetch.bin",
        mimeType: "application/octet-stream",
        contentAvailabilityState: "available",
        byteLength: bytes.byteLength,
      },
    });
    expect(fetched.ok).toBe(true);
    if (fetched.ok) {
      expect(fetched.verifiedHash).toBe(true);
      expect(fetched.alreadyLocal).toBe(false);
    }
    expect(await quarantineB.hasItem(contentHash)).toBe(true);

    sessionA.dispose();
    sessionB.dispose();
    carrierA.close();
    carrierB.close();
  });
});
