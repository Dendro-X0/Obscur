/**
 * G4aa — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list lab prove.
 * refusedAll true · cycled true · labDidFetch true · discarded true · previewRefused true · exportRefused true · listRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  refusedAll: boolean;
  cycled: boolean;
  labDidFetch: boolean;
  discarded: boolean;
  previewRefused: boolean;
  exportRefused: boolean;
  listRefused: boolean;
  firstFetchHash: string | null;
  secondFetchHash: string | null;
  secondItemId: string | null;
  detail: string;
}>;

/** Refuse-all then re-receive then discard→refuse-preview+export, then list omits · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab = async (params: Readonly<{
  firstWire: string;
  secondWire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabResult> => {
  const exported = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab({
    firstWire: params.firstWire,
    secondWire: params.secondWire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  if (
    !exported.ok
    || exported.refusedAll !== true
    || exported.cycled !== true
    || exported.labDidFetch !== true
    || exported.discarded !== true
    || exported.previewRefused !== true
    || exported.exportRefused !== true
    || !exported.secondItemId
  ) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: exported.refusedAll,
      cycled: exported.cycled,
      labDidFetch: exported.labDidFetch,
      discarded: exported.discarded,
      previewRefused: exported.previewRefused,
      exportRefused: exported.exportRefused,
      listRefused: false,
      firstFetchHash: exported.firstFetchHash,
      secondFetchHash: exported.secondFetchHash,
      secondItemId: exported.secondItemId,
      detail: `${exported.detail} · refuse-all then re-receive then discard refuse-preview+export+list lab refused · productionDhtPass false`,
    };
  }

  const pending = await params.quarantine.listPending();
  const listRefused = !pending.some((row) => row.id === exported.secondItemId);
  if (!listRefused) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: true,
      cycled: true,
      labDidFetch: true,
      discarded: true,
      previewRefused: true,
      exportRefused: true,
      listRefused: false,
      firstFetchHash: exported.firstFetchHash,
      secondFetchHash: exported.secondFetchHash,
      secondItemId: exported.secondItemId,
      detail: "Discarded item still listed after preview+export refuse · refuse-preview+export+list incomplete · productionDhtPass false · ≠ AV invent",
    };
  }

  return {
    ok: true,
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    refusedAll: true,
    cycled: true,
    labDidFetch: true,
    discarded: true,
    previewRefused: true,
    exportRefused: true,
    listRefused: true,
    firstFetchHash: exported.firstFetchHash,
    secondFetchHash: exported.secondFetchHash,
    secondItemId: exported.secondItemId,
    detail: `Receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list lab · first ${exported.firstFetchHash?.slice(0, 12)}… · second ${exported.secondFetchHash?.slice(0, 12)}… · refusedAll · cycled · labDidFetch · discarded · previewRefused · exportRefused · listRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  refusedAll: boolean;
  cycled: boolean;
  labDidFetch: boolean;
  discarded: boolean;
  previewRefused: boolean;
  exportRefused: boolean;
  listRefused: boolean;
  detail: string;
}>;

/** Lab soak: refuse-all → re-receive+fetch → discard → preview+export refused + list omits · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4aa-remaster",
    peerProfileId: "g4aa-peer",
  });

  const firstPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 171, 172, 173]);
  const firstAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4aa-refuse-all-first.png",
    mimeType: "image/png",
    bytes: firstPng,
  });
  if (!firstAttached.ok) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: false,
      cycled: false,
      labDidFetch: false,
      discarded: false,
      previewRefused: false,
      exportRefused: false,
      listRefused: false,
      detail: "Peer attach (first) failed · productionDhtPass false · ≠ AV invent",
    };
  }
  const firstSent = proveQuarantineSendPointer({ item: firstAttached.item });
  if (!firstSent.ok || !firstSent.wire) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: false,
      cycled: false,
      labDidFetch: false,
      discarded: false,
      previewRefused: false,
      exportRefused: false,
      listRefused: false,
      detail: firstSent.detail,
    };
  }

  const secondPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 181, 182, 183]);
  const secondAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4aa-refuse-all-second.png",
    mimeType: "image/png",
    bytes: secondPng,
  });
  if (!secondAttached.ok) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: false,
      cycled: false,
      labDidFetch: false,
      discarded: false,
      previewRefused: false,
      exportRefused: false,
      listRefused: false,
      detail: "Peer attach (second) failed · productionDhtPass false · ≠ AV invent",
    };
  }
  const secondSent = proveQuarantineSendPointer({ item: secondAttached.item });
  if (!secondSent.ok || !secondSent.wire) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: false,
      cycled: false,
      labDidFetch: false,
      discarded: false,
      previewRefused: false,
      exportRefused: false,
      listRefused: false,
      detail: secondSent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab({
    firstWire: firstSent.wire,
    secondWire: secondSent.wire,
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
  });

  if (
    !proved.ok
    || proved.refusedAll !== true
    || proved.cycled !== true
    || proved.labDidFetch !== true
    || proved.discarded !== true
    || proved.previewRefused !== true
    || proved.exportRefused !== true
    || proved.listRefused !== true
    || proved.firstFetchHash !== firstAttached.item.id
    || proved.secondFetchHash !== secondAttached.item.id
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
      refusedAll: proved.refusedAll,
      cycled: proved.cycled,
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
    refusedAll: true,
    cycled: true,
    labDidFetch: true,
    discarded: true,
    previewRefused: true,
    exportRefused: true,
    listRefused: true,
    detail: proved.detail,
  };
};
