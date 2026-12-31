import { describe, expect, it } from "vitest";
import { createLabQuarantinePorts } from "../quarantine";
import {
  createMemoryCasBlobBus,
  fetchPeerCasBlobIntoQuarantine,
  offerFromQuarantine,
  sha256HexOf,
} from "./cas-blob-ports";

describe("peer CAS blob fetch", () => {
  it("Bob fetches Alice blob · hash verifies · lands in Bob quarantine", async () => {
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 1, 2, 3, 4]);
    const expectedHash = await sha256HexOf(png);

    const alice = createLabQuarantinePorts({ profileId: "alice" });
    const bob = createLabQuarantinePorts({ profileId: "bob" });
    const attached = await alice.attachBytes({
      fileName: "peer.png",
      mimeType: "image/png",
      bytes: png,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    expect(attached.item.id).toBe(expectedHash);

    const bus = createMemoryCasBlobBus();
    bus.registerOffer("alice", offerFromQuarantine(alice));
    const transport = bus.createTransport("bob");

    expect(await bob.hasItem(expectedHash)).toBe(false);

    const fetched = await fetchPeerCasBlobIntoQuarantine({
      quarantine: bob,
      transport,
      attachment: {
        quarantineItemId: expectedHash,
        fileName: "peer.png",
        mimeType: "image/png",
        contentAvailabilityState: "available",
        byteLength: png.byteLength,
      },
    });
    expect(fetched).toEqual({
      ok: true,
      alreadyLocal: false,
      itemId: expectedHash,
      verifiedHash: true,
    });
    expect(await bob.hasItem(expectedHash)).toBe(true);

    const preview = await bob.createPreviewObjectUrl(expectedHash);
    expect(preview.ok).toBe(true);
    if (preview.ok) {
      bob.revokePreviewObjectUrl(preview.objectUrl);
    }

    const again = await fetchPeerCasBlobIntoQuarantine({
      quarantine: bob,
      transport,
      attachment: {
        quarantineItemId: expectedHash,
        fileName: "peer.png",
        mimeType: "image/png",
        contentAvailabilityState: "available",
        byteLength: png.byteLength,
      },
    });
    expect(again.ok).toBe(true);
    if (again.ok) {
      expect(again.alreadyLocal).toBe(true);
    }
  });

  it("refuses hash mismatch", async () => {
    const bob = createLabQuarantinePorts({ profileId: "bob" });
    const transport = {
      requestBlob: async () => new Uint8Array([1, 2, 3]),
    };
    const result = await fetchPeerCasBlobIntoQuarantine({
      quarantine: bob,
      transport,
      attachment: {
        quarantineItemId: "ab".repeat(32),
        fileName: "x.bin",
        mimeType: "application/octet-stream",
        contentAvailabilityState: "available",
        byteLength: 3,
      },
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.reason).toBe("hash_mismatch");
    }
  });
});
