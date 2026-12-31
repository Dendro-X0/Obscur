/**
 * G4s — Quarantine receive→fetch→discard→refuse-preview+export lab prove.
 * labDidFetch true · discarded true · previewRefused true · exportRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardLab } from "./quarantine-receive-fetch-discard-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefusePreviewExportLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  previewRefused: boolean;
  exportRefused: boolean;
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → discard → preview+export refused · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefusePreviewExportLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefusePreviewExportLabResult> => {
  const discarded = await proveQuarantineReceiveFetchDiscardLab({
    wire: params.wire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  if (!discarded.ok || !discarded.itemId || discarded.labDidFetch !== true || discarded.discarded !== true) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: discarded.labDidFetch,
      discarded: discarded.discarded,
      previewRefused: false,
      exportRefused: false,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: `${discarded.detail} · refuse-preview+export lab refused · productionDhtPass false`,
    };
  }

  const preview = await params.quarantine.createPreviewObjectUrl(discarded.itemId);
  const previewRefused = preview.ok === false;
  if (!previewRefused) {
    params.quarantine.revokePreviewObjectUrl(preview.objectUrl);
  }

  const exported = await params.quarantine.exportItem({
    itemId: discarded.itemId,
    userConsentConfirmed: true,
  });
  const exportRefused = exported.status === "failed";

  if (!previewRefused || !exportRefused) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: true,
      discarded: true,
      previewRefused,
      exportRefused,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: "Preview or export still ok after discard · refuse-preview+export incomplete · productionDhtPass false · ≠ AV invent",
    };
  }

  return {
    ok: true,
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    labDidFetch: true,
    discarded: true,
    previewRefused: true,
    exportRefused: true,
    fetchHash: discarded.fetchHash,
    itemId: discarded.itemId,
    detail: `Receive→fetch→discard→refuse-preview+export lab · ${discarded.fetchHash?.slice(0, 12)}… · labDidFetch · discarded · previewRefused · exportRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefusePreviewExportLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  previewRefused: boolean;
  exportRefused: boolean;
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → discard → preview+export refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefusePreviewExportLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefusePreviewExportLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4s-remaster",
    peerProfileId: "g4s-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 221, 222, 223]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4s-refuse-preview-export.png",
    mimeType: "image/png",
    bytes: png,
  });

  if (!attached.ok) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: false,
      discarded: false,
      previewRefused: false,
      exportRefused: false,
      detail: "Peer attach failed · productionDhtPass false · ≠ AV invent",
    };
  }

  const sent = proveQuarantineSendPointer({ item: attached.item });
  if (!sent.ok || !sent.wire) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: false,
      discarded: false,
      previewRefused: false,
      exportRefused: false,
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefusePreviewExportLab({
    wire: sent.wire,
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
  });

  if (
    !proved.ok
    || proved.labDidFetch !== true
    || proved.discarded !== true
    || proved.previewRefused !== true
    || proved.exportRefused !== true
    || proved.fetchHash !== attached.item.id
    || proved.productionDhtPass !== false
    || proved.dhtUnsupportedThisRelease !== true
    || proved.liveWireReceiveClaimable !== false
    || proved.allowSystemOpen !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: proved.labDidFetch,
      discarded: proved.discarded,
      previewRefused: proved.previewRefused,
      exportRefused: proved.exportRefused,
      detail: proved.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    labDidFetch: true,
    discarded: true,
    previewRefused: true,
    exportRefused: true,
    detail: proved.detail,
  };
};
