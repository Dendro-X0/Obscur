/**
 * G4d — Files-door Fetch by content hash (memory CAS remaster transport).
 * productionDhtPass always false · dhtUnsupportedThisRelease true.
 */

import type { QuarantinePorts } from "../quarantine";
import {
  fetchPeerCasBlobIntoQuarantine,
  sha256HexOf,
  type CasBlobTransport,
  type FetchPeerCasBlobResult,
} from "./cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "./remaster-file-transfer-wire";

export type FetchRemasterCasBlobByHashResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  itemId: string | null;
  alreadyLocal: boolean;
  verifiedHash: boolean;
  detail: string;
  fetch: FetchPeerCasBlobResult | null;
}>;

export const fetchRemasterCasBlobByContentHash = async (params: Readonly<{
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
  contentHash: string;
  fileName?: string;
  mimeType?: string;
  byteLength?: number;
}>): Promise<FetchRemasterCasBlobByHashResult> => {
  const contentHash = params.contentHash.trim().toLowerCase();
  if (!contentHash || !/^[a-f0-9]{16,128}$/.test(contentHash)) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      itemId: null,
      alreadyLocal: false,
      verifiedHash: false,
      detail: "Content hash required · productionDhtPass false · DHT unsupported this release",
      fetch: null,
    };
  }

  const fetched = await fetchPeerCasBlobIntoQuarantine({
    quarantine: params.quarantine,
    transport: params.transport,
    attachment: {
      quarantineItemId: contentHash,
      fileName: (params.fileName?.trim() || `cas-${contentHash.slice(0, 12)}.bin`),
      mimeType: params.mimeType?.trim() || "application/octet-stream",
      contentAvailabilityState: "available",
      byteLength: params.byteLength ?? 0,
    },
  });

  if (!fetched.ok) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      itemId: null,
      alreadyLocal: false,
      verifiedHash: false,
      detail: `Fetch failed (${fetched.reason}) · productionDhtPass false · DHT unsupported this release`,
      fetch: fetched,
    };
  }

  return {
    ok: true,
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    itemId: fetched.itemId,
    alreadyLocal: fetched.alreadyLocal,
    verifiedHash: fetched.verifiedHash,
    detail: fetched.alreadyLocal
      ? `Already local · ${fetched.itemId.slice(0, 12)}… · productionDhtPass false · DHT unsupported this release`
      : `Fetched · hash verified · ${fetched.itemId.slice(0, 12)}… · productionDhtPass false · DHT unsupported this release`,
    fetch: fetched,
  };
};

export type FilesFetchByHashSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  contentHash: string | null;
  detail: string;
}>;

/** Lab soak: peer offer → Files-door hash fetch into remaster quarantine · Pass stays false. */
export const runFilesFetchByHashLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<FilesFetchByHashSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4d-remaster",
    peerProfileId: "g4d-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 4, 5, 6, 7]);
  const contentHash = await sha256HexOf(png);

  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4d-stranger.png",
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
      detail: "Peer seed failed · productionDhtPass false · DHT unsupported this release",
    };
  }

  const fetched = await fetchRemasterCasBlobByContentHash({
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
    contentHash,
    fileName: "g4d-stranger.png",
    mimeType: "image/png",
    byteLength: png.byteLength,
  });

  if (!fetched.ok || !fetched.verifiedHash) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      contentHash,
      detail: fetched.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    contentHash,
    detail: fetched.detail,
  };
};
