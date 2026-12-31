/**
 * G4u — Quarantine receive→fetch→discard→refuse-preview+export+list+fetch lab prove.
 * labDidFetch true · discarded true · previewRefused true · exportRefused true · listRefused true · fetchRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardRefusePreviewExportListLab } from "./quarantine-receive-fetch-discard-refuse-preview-export-list-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLabResult = Readonly<{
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
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → discard → preview+export+list refused + local fetch refused · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLabResult> => {
  const refused = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListLab({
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
      fetchRefused: false,
      fetchHash: refused.fetchHash,
      itemId: refused.itemId,
      detail: `${refused.detail} · refuse-preview+export+list+fetch lab refused · productionDhtPass false`,
    };
  }

  const stillHas = await params.quarantine.hasItem(refused.itemId);
  const bytes = await params.quarantine.readBytesById(refused.itemId);
  const fetchRefused = stillHas === false && bytes === null;
  if (!fetchRefused) {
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
      fetchRefused: false,
      fetchHash: refused.fetchHash,
      itemId: refused.itemId,
      detail: "Local CAS still readable after preview+export+list refuse · refuse-preview+export+list+fetch incomplete · productionDhtPass false · ≠ AV invent",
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
    fetchHash: refused.fetchHash,
    itemId: refused.itemId,
    detail: `Receive→fetch→discard→refuse-preview+export+list+fetch lab · ${refused.fetchHash?.slice(0, 12)}… · labDidFetch · discarded · previewRefused · exportRefused · listRefused · fetchRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefusePreviewExportListFetchLabSoakResult = Readonly<{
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
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → discard → preview+export+list+fetch refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefusePreviewExportListFetchLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4u-remaster",
    peerProfileId: "g4u-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 11, 12, 13]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4u-refuse-preview-export-list-fetch.png",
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
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLab({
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
    detail: proved.detail,
  };
};
