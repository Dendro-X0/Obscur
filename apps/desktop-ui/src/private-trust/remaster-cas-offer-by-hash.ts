/**
 * G4e — Files-door Offer by content hash (share local quarantine id for peer Fetch).
 * productionDhtPass always false · dhtUnsupportedThisRelease true.
 */

import type { QuarantineItem, QuarantinePorts } from "../quarantine";
import {
  fetchPeerCasBlobIntoQuarantine,
  sha256HexOf,
} from "./cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "./remaster-file-transfer-wire";

export type ResolveRemasterCasOfferHashResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  contentHash: string | null;
  detail: string;
}>;

/** Validate local quarantine item as shareable content-hash offer · ≠ DHT Pass. */
export const resolveRemasterCasOfferHash = async (params: Readonly<{
  quarantine: QuarantinePorts;
  item: Pick<QuarantineItem, "id" | "fileName">;
}>): Promise<ResolveRemasterCasOfferHashResult> => {
  const contentHash = params.item.id.trim().toLowerCase();
  if (!contentHash || !/^[a-f0-9]{16,128}$/.test(contentHash)) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      contentHash: null,
      detail: "Content hash id required · productionDhtPass false · DHT unsupported this release",
    };
  }

  const bytes = await params.quarantine.readBytesById(contentHash);
  if (!bytes || bytes.byteLength === 0) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      contentHash: null,
      detail: `Offer miss · ${params.item.fileName} · productionDhtPass false · DHT unsupported this release`,
    };
  }

  const digest = await sha256HexOf(bytes);
  if (digest !== contentHash) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      contentHash: null,
      detail: "Hash mismatch · productionDhtPass false · DHT unsupported this release",
    };
  }

  return {
    ok: true,
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    contentHash,
    detail: `Offer ready · ${contentHash.slice(0, 12)}… · peer uses Files Fetch · productionDhtPass false · DHT unsupported this release`,
  };
};

export type FilesOfferByHashSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  contentHash: string | null;
  detail: string;
}>;

/** Lab soak: remaster attach → offer hash → peer fetch · Pass stays false. */
export const runFilesOfferByHashLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<FilesOfferByHashSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4e-remaster",
    peerProfileId: "g4e-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 8, 9, 10, 11]);
  const contentHash = await sha256HexOf(png);

  const attached = await active.remasterQuarantine.attachBytes({
    fileName: "g4e-offer.png",
    mimeType: "image/png",
    bytes: png,
  });
  if (!attached.ok || attached.item.id !== contentHash) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      contentHash,
      detail: "Remaster attach failed · productionDhtPass false · DHT unsupported this release",
    };
  }

  const offered = await resolveRemasterCasOfferHash({
    quarantine: active.remasterQuarantine,
    item: attached.item,
  });
  if (!offered.ok || offered.contentHash !== contentHash) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      contentHash,
      detail: offered.detail,
    };
  }

  const peerTransport = active.bus.createTransport(active.peerPeerId);
  const fetched = await fetchPeerCasBlobIntoQuarantine({
    quarantine: active.peerQuarantine,
    transport: peerTransport,
    attachment: {
      quarantineItemId: contentHash,
      fileName: "g4e-offer.png",
      mimeType: "image/png",
      contentAvailabilityState: "available",
      byteLength: png.byteLength,
    },
  });

  if (!fetched.ok || !fetched.verifiedHash) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      contentHash,
      detail: `Peer fetch failed · productionDhtPass false · DHT unsupported this release`,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    contentHash,
    detail: offered.detail,
  };
};
