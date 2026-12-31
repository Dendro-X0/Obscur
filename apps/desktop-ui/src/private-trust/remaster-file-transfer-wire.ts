/**
 * G4-core — remaster file transfer wire (memory CAS · no production DHT).
 * productionDhtPass always false · dhtUnsupportedThisRelease true.
 */

import { createLabQuarantinePorts, type QuarantinePorts } from "../quarantine";
import {
  createMemoryCasBlobBus,
  fetchPeerCasBlobIntoQuarantine,
  offerFromQuarantine,
  sha256HexOf,
  type CasBlobTransport,
  type MemoryCasBlobBus,
} from "./cas-blob-ports";

export type RemasterFileTransferWire = Readonly<{
  remasterQuarantine: QuarantinePorts;
  peerQuarantine: QuarantinePorts;
  bus: MemoryCasBlobBus;
  /** Remaster face Fetch — excludes remaster self-offer. */
  remasterFetchTransport: CasBlobTransport;
  remasterPeerId: string;
  peerPeerId: string;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
}>;

export type CreateRemasterFileTransferWireParams = Readonly<{
  remasterProfileId?: string;
  peerProfileId?: string;
}>;

export const createRemasterFileTransferWire = (
  params?: CreateRemasterFileTransferWireParams,
): RemasterFileTransferWire => {
  const remasterPeerId = (params?.remasterProfileId ?? "remaster-ft").trim() || "remaster-ft";
  const peerPeerId = (params?.peerProfileId ?? "peer-ft").trim() || "peer-ft";
  const remasterQuarantine = createLabQuarantinePorts({
    profileId: remasterPeerId,
    saveAs: () => true,
  });
  const peerQuarantine = createLabQuarantinePorts({
    profileId: peerPeerId,
    saveAs: () => true,
  });
  const bus = createMemoryCasBlobBus();
  bus.registerOffer(remasterPeerId, offerFromQuarantine(remasterQuarantine));
  bus.registerOffer(peerPeerId, offerFromQuarantine(peerQuarantine));
  return {
    remasterQuarantine,
    peerQuarantine,
    bus,
    remasterFetchTransport: bus.createTransport(remasterPeerId),
    remasterPeerId,
    peerPeerId,
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
  };
};

export type RemasterFileTransferWireSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  remasterFetchOk: boolean;
  hashVerified: boolean;
  remasterPreviewOk: boolean;
  contentHash: string | null;
  detail: string;
}>;

/** Peer offer → remaster fetch+preview · DHT unsupported · Pass flags false. */
export const runRemasterFileTransferWireSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<RemasterFileTransferWireSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire();
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 1, 2, 3, 4]);
  const contentHash = await sha256HexOf(png);

  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4-core-stranger.png",
    mimeType: "image/png",
    bytes: png,
  });
  if (!attached.ok || attached.item.id !== contentHash) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      remasterFetchOk: false,
      hashVerified: false,
      remasterPreviewOk: false,
      contentHash,
      detail: "Peer offer failed · productionDhtPass false · DHT unsupported this release",
    };
  }

  const fetched = await fetchPeerCasBlobIntoQuarantine({
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
    attachment: {
      quarantineItemId: contentHash,
      fileName: "g4-core-stranger.png",
      mimeType: "image/png",
      contentAvailabilityState: "available",
      byteLength: png.byteLength,
    },
  });

  let remasterPreviewOk = false;
  if (fetched.ok) {
    const preview = await active.remasterQuarantine.createPreviewObjectUrl(fetched.itemId);
    remasterPreviewOk = preview.ok;
    if (preview.ok) {
      active.remasterQuarantine.revokePreviewObjectUrl(preview.objectUrl);
    }
  }

  const ok = fetched.ok === true
    && fetched.verifiedHash === true
    && remasterPreviewOk
    && active.productionDhtPass === false
    && active.dhtUnsupportedThisRelease === true;

  return {
    ok,
    classification: ok ? "Landed" : "Blocked",
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    remasterFetchOk: fetched.ok === true,
    hashVerified: fetched.ok === true && fetched.verifiedHash === true,
    remasterPreviewOk,
    contentHash,
    detail: ok
      ? "G4-core remaster file transfer L1 Landed — memory CAS stranger fetch · productionDhtPass false · DHT unsupported this release"
      : "G4-core remaster file transfer Blocked · productionDhtPass false · DHT unsupported this release",
  };
};
