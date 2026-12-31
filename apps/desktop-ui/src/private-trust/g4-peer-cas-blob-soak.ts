/**
 * G4 peer CAS soak — Alice offer → Bob fetch+verify → preview.
 * ≠ Matrix mxc · ≠ invent DHT swarm Pass.
 */

import { createLabQuarantinePorts } from "../quarantine";
import {
  createMemoryCasBlobBus,
  fetchPeerCasBlobIntoQuarantine,
  offerFromQuarantine,
  sha256HexOf,
} from "./cas-blob-ports";

export type G4PeerCasMatrix = {
  aliceOfferReady: boolean;
  bobFetchOk: boolean;
  hashVerified: boolean;
  bobPreviewOk: boolean;
  honestyNotMatrixMxc: true;
};

export type G4PeerCasSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Blocked";
  peerBlobCasClaimable: boolean;
  peerBlobCasL1Pass: boolean;
  matrix: G4PeerCasMatrix;
  detail: string;
  contentHash: string | null;
}>;

export const runG4PeerCasBlobSoak = async (): Promise<G4PeerCasSoakResult> => {
  const matrix: G4PeerCasMatrix = {
    aliceOfferReady: false,
    bobFetchOk: false,
    hashVerified: false,
    bobPreviewOk: false,
    honestyNotMatrixMxc: true,
  };

  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 9, 8, 7, 6]);
  const contentHash = await sha256HexOf(png);

  const alice = createLabQuarantinePorts({ profileId: "alice-cas" });
  const bob = createLabQuarantinePorts({ profileId: "bob-cas" });
  const attached = await alice.attachBytes({
    fileName: "cas-soak.png",
    mimeType: "image/png",
    bytes: png,
  });
  matrix.aliceOfferReady = attached.ok === true
    && attached.item.id === contentHash;

  const bus = createMemoryCasBlobBus();
  bus.registerOffer("alice-cas", offerFromQuarantine(alice));
  const transport = bus.createTransport("bob-cas");

  const fetched = await fetchPeerCasBlobIntoQuarantine({
    quarantine: bob,
    transport,
    attachment: {
      quarantineItemId: contentHash,
      fileName: "cas-soak.png",
      mimeType: "image/png",
      contentAvailabilityState: "available",
      byteLength: png.byteLength,
    },
  });
  matrix.bobFetchOk = fetched.ok === true;
  matrix.hashVerified = fetched.ok === true && fetched.verifiedHash === true;

  if (fetched.ok) {
    const preview = await bob.createPreviewObjectUrl(fetched.itemId);
    matrix.bobPreviewOk = preview.ok;
    if (preview.ok) {
      bob.revokePreviewObjectUrl(preview.objectUrl);
    }
  }

  const peerBlobCasClaimable = (
    matrix.aliceOfferReady
    && matrix.bobFetchOk
    && matrix.hashVerified
    && matrix.bobPreviewOk
    && matrix.honestyNotMatrixMxc
  );

  return {
    ok: peerBlobCasClaimable,
    classification: peerBlobCasClaimable ? "Pass" : "Blocked",
    peerBlobCasClaimable,
    peerBlobCasL1Pass: peerBlobCasClaimable,
    matrix,
    detail: peerBlobCasClaimable
      ? "G4 peer CAS L1 Pass — dual-profile memory fetch+hash · ≠ Matrix mxc / DHT swarm"
      : "G4 peer CAS incomplete · Pass not claimed",
    contentHash,
  };
};
