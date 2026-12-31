/**
 * G4t — Quarantine receive→fetch→discard→refuse-preview+export+list lab prove.
 * labDidFetch true · discarded true · previewRefused true · exportRefused true · listRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardRefusePreviewExportLab } from "./quarantine-receive-fetch-discard-refuse-preview-export-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefusePreviewExportListLabResult = Readonly<{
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
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → discard → preview+export refused + list omits · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefusePreviewExportListLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefusePreviewExportListLabResult> => {
  const refused = await proveQuarantineReceiveFetchDiscardRefusePreviewExportLab({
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
      listRefused: false,
      fetchHash: refused.fetchHash,
      itemId: refused.itemId,
      detail: `${refused.detail} · refuse-preview+export+list lab refused · productionDhtPass false`,
    };
  }

  const pending = await params.quarantine.listPending();
  const listRefused = !pending.some((row) => row.id === refused.itemId);
  if (!listRefused) {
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
      listRefused: false,
      fetchHash: refused.fetchHash,
      itemId: refused.itemId,
      detail: "Discarded item still listed after preview+export refuse · refuse-preview+export+list incomplete · productionDhtPass false · ≠ AV invent",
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
    fetchHash: refused.fetchHash,
    itemId: refused.itemId,
    detail: `Receive→fetch→discard→refuse-preview+export+list lab · ${refused.fetchHash?.slice(0, 12)}… · labDidFetch · discarded · previewRefused · exportRefused · listRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefusePreviewExportListLabSoakResult = Readonly<{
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
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → discard → preview+export+list refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefusePreviewExportListLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefusePreviewExportListLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4t-remaster",
    peerProfileId: "g4t-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 241, 242, 243]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4t-refuse-preview-export-list.png",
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
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListLab({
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
    detail: proved.detail,
  };
};
