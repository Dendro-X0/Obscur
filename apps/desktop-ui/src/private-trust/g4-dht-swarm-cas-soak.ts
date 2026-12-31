/**
 * G4 DHT swarm CAS soak (lab) — announce → XOR find → fetch+hash → preview.
 * productionDhtPass always false · ≠ Matrix mxc · ≠ libp2p wire.
 */

import { createLabQuarantinePorts } from "../quarantine";
import {
  fetchPeerCasBlobIntoQuarantine,
  offerFromQuarantine,
  sha256HexOf,
} from "./cas-blob-ports";
import { createLabDhtCasSwarm } from "./dht-cas-swarm";

export type G4DhtSwarmMatrix = {
  aliceAnnounceOk: boolean;
  xorFindHit: boolean;
  bobFetchOk: boolean;
  hashVerified: boolean;
  bobPreviewOk: boolean;
  honestyNotMatrixMxc: true;
  honestyNotProductionDht: true;
};

export type G4DhtSwarmSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Blocked";
  dhtSwarmCasClaimable: boolean;
  dhtSwarmCasL1Pass: boolean;
  /** Always false — lab XOR swarm ≠ production DHT. */
  productionDhtPass: false;
  matrix: G4DhtSwarmMatrix;
  detail: string;
  contentHash: string | null;
}>;

export const runG4DhtSwarmCasSoak = async (): Promise<G4DhtSwarmSoakResult> => {
  const matrix: G4DhtSwarmMatrix = {
    aliceAnnounceOk: false,
    xorFindHit: false,
    bobFetchOk: false,
    hashVerified: false,
    bobPreviewOk: false,
    honestyNotMatrixMxc: true,
    honestyNotProductionDht: true,
  };

  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 11, 12, 13]);
  const contentHash = await sha256HexOf(png);

  const alice = createLabQuarantinePorts({ profileId: "alice-dht-soak" });
  const bob = createLabQuarantinePorts({ profileId: "bob-dht-soak" });
  const attached = await alice.attachBytes({
    fileName: "dht-soak.png",
    mimeType: "image/png",
    bytes: png,
  });

  const aliceId = "aa".repeat(16);
  const bobId = "bb".repeat(16);
  const swarm = createLabDhtCasSwarm({ providerLimit: 3 });
  swarm.join({ nodeId: aliceId, offer: offerFromQuarantine(alice) });
  swarm.join({ nodeId: bobId, offer: offerFromQuarantine(bob) });

  matrix.aliceAnnounceOk = attached.ok === true
    && attached.item.id === contentHash
    && swarm.announce(aliceId, contentHash);

  const providers = swarm.findProviders(contentHash, bobId);
  matrix.xorFindHit = providers.includes(aliceId);

  const fetched = await fetchPeerCasBlobIntoQuarantine({
    quarantine: bob,
    transport: swarm.asTransport(bobId),
    attachment: {
      quarantineItemId: contentHash,
      fileName: "dht-soak.png",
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

  const dhtSwarmCasClaimable = (
    matrix.aliceAnnounceOk
    && matrix.xorFindHit
    && matrix.bobFetchOk
    && matrix.hashVerified
    && matrix.bobPreviewOk
    && matrix.honestyNotMatrixMxc
    && matrix.honestyNotProductionDht
  );

  return {
    ok: dhtSwarmCasClaimable,
    classification: dhtSwarmCasClaimable ? "Pass" : "Blocked",
    dhtSwarmCasClaimable,
    dhtSwarmCasL1Pass: dhtSwarmCasClaimable,
    productionDhtPass: false,
    matrix,
    detail: dhtSwarmCasClaimable
      ? "G4 DHT swarm CAS L1 Pass — lab XOR provider find+fetch · productionDhtPass false"
      : "G4 DHT swarm CAS incomplete · Pass not claimed",
    contentHash,
  };
};
