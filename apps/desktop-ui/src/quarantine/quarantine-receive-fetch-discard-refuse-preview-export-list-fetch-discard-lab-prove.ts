/**
 * G4v — Quarantine receive→fetch→discard→refuse-preview+export+list+fetch+discard lab prove.
 * labDidFetch true · discarded true · previewRefused true · exportRefused true · listRefused true · fetchRefused true · discardRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLab } from "./quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  previewRefused: boolean;
  exportRefused: boolean;
  listRefused: boolean;
  fetchRefused: boolean;
  discardRefused: boolean;
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → discard → preview+export+list+fetch refused + second discard refused · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabResult> => {
  const refused = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLab({
    wire: params.wire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  if (
    !refused.ok
    || !refused.itemId
    || refused.labDidFetch !== true
    || refused.discarded !== true
    || refused.previewRefused !== true
    || refused.exportRefused !== true
    || refused.listRefused !== true
    || refused.fetchRefused !== true
  ) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: refused.labDidFetch,
      discarded: refused.discarded,
      previewRefused: refused.previewRefused,
      exportRefused: refused.exportRefused,
      listRefused: refused.listRefused,
      fetchRefused: refused.fetchRefused,
      discardRefused: false,
      fetchHash: refused.fetchHash,
      itemId: refused.itemId,
      detail: `${refused.detail} · refuse-preview+export+list+fetch+discard lab refused · productionDhtPass false`,
    };
  }

  const second = await params.quarantine.discardItem(refused.itemId);
  const discardRefused = second.ok === false && second.reason === "not_found";
  if (!discardRefused) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: true,
      discarded: true,
      previewRefused: true,
      exportRefused: true,
      listRefused: true,
      fetchRefused: true,
      discardRefused: false,
      fetchHash: refused.fetchHash,
      itemId: refused.itemId,
      detail: "Second discard still ok after full refuse · refuse-preview+export+list+fetch+discard incomplete · productionDhtPass false · ≠ AV invent",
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
    listRefused: true,
    fetchRefused: true,
    discardRefused: true,
    fetchHash: refused.fetchHash,
    itemId: refused.itemId,
    detail: `Receive→fetch→discard→refuse-preview+export+list+fetch+discard lab · ${refused.fetchHash?.slice(0, 12)}… · labDidFetch · discarded · previewRefused · exportRefused · listRefused · fetchRefused · discardRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabSoakResult = Readonly<{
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
  listRefused: boolean;
  fetchRefused: boolean;
  discardRefused: boolean;
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → discard → preview+export+list+fetch+discard refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4v-remaster",
    peerProfileId: "g4v-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 31, 32, 33]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4v-refuse-preview-export-list-fetch-discard.png",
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
      listRefused: false,
      fetchRefused: false,
      discardRefused: false,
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
      listRefused: false,
      fetchRefused: false,
      discardRefused: false,
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab({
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
    || proved.listRefused !== true
    || proved.fetchRefused !== true
    || proved.discardRefused !== true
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
      listRefused: proved.listRefused,
      fetchRefused: proved.fetchRefused,
      discardRefused: proved.discardRefused,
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
    listRefused: true,
    fetchRefused: true,
    discardRefused: true,
    detail: proved.detail,
  };
};
