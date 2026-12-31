import { describe, expect, it } from "vitest";
import { createLabQuarantinePorts } from "../quarantine";
import {
  fetchPeerCasBlobIntoQuarantine,
  offerFromQuarantine,
  sha256HexOf,
} from "./cas-blob-ports";
import { createLabDhtCasSwarm, xorDistanceHex } from "./dht-cas-swarm";

describe("lab DHT CAS swarm", () => {
  it("orders providers by XOR distance", () => {
    const origin = "aa".repeat(16);
    const near = "ab".repeat(16);
    const far = "ff".repeat(16);
    expect(xorDistanceHex(origin, near) < xorDistanceHex(origin, far)).toBe(true);
  });

  it("Bob finds Alice via DHT announce then fetch+hash lands in quarantine", async () => {
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 5, 4]);
    const hash = await sha256HexOf(png);

    const aliceQ = createLabQuarantinePorts({ profileId: "alice-dht" });
    const bobQ = createLabQuarantinePorts({ profileId: "bob-dht" });
    const relayQ = createLabQuarantinePorts({ profileId: "relay-dht" });

    const attached = await aliceQ.attachBytes({
      fileName: "dht.png",
      mimeType: "image/png",
      bytes: png,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }

    const swarm = createLabDhtCasSwarm({ providerLimit: 2 });
    const aliceId = "a1".repeat(16);
    const bobId = "b2".repeat(16);
    const relayId = "c3".repeat(16);

    swarm.join({ nodeId: aliceId, offer: offerFromQuarantine(aliceQ) });
    swarm.join({ nodeId: bobId, offer: offerFromQuarantine(bobQ) });
    swarm.join({
      nodeId: relayId,
      offer: offerFromQuarantine(relayQ),
    });

    expect(swarm.announce(aliceId, hash)).toBe(true);
    const found = swarm.findProviders(hash, bobId);
    expect(found).toContain(aliceId);
    expect(found).not.toContain(bobId);

    const fetched = await fetchPeerCasBlobIntoQuarantine({
      quarantine: bobQ,
      transport: swarm.asTransport(bobId),
      attachment: {
        quarantineItemId: hash,
        fileName: "dht.png",
        mimeType: "image/png",
        contentAvailabilityState: "available",
        byteLength: png.byteLength,
      },
    });
    expect(fetched).toEqual({
      ok: true,
      alreadyLocal: false,
      itemId: hash,
      verifiedHash: true,
    });
    expect(await bobQ.hasItem(hash)).toBe(true);
  });

  it("misses when nothing announced", async () => {
    const swarm = createLabDhtCasSwarm();
    const bobId = "b2".repeat(16);
    swarm.join({
      nodeId: bobId,
      offer: async () => null,
    });
    expect(swarm.findProviders("ab".repeat(32), bobId)).toEqual([]);
    expect(await swarm.asTransport(bobId).requestBlob("ab".repeat(32))).toBeNull();
  });
});
