/**
 * G4z — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab prove.
 * refusedAll true · cycled true · labDidFetch true · discarded true · previewRefused true · exportRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabResult = Readonly<{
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
  firstFetchHash: string | null;
  secondFetchHash: string | null;
  secondItemId: string | null;
  detail: string;
}>;

/** Refuse-all then re-receive then discard→refuse-preview, then export refused · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab = async (params: Readonly<{
  firstWire: string;
  secondWire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabResult> => {
  const previewed = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab({
    firstWire: params.firstWire,
    secondWire: params.secondWire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  if (
    !previewed.ok
    || previewed.refusedAll !== true
    || previewed.cycled !== true
    || previewed.labDidFetch !== true
    || previewed.discarded !== true
    || previewed.previewRefused !== true
    || !previewed.secondItemId
  ) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: previewed.refusedAll,
      cycled: previewed.cycled,
      labDidFetch: previewed.labDidFetch,
      discarded: previewed.discarded,
      previewRefused: previewed.previewRefused,
      exportRefused: false,
      firstFetchHash: previewed.firstFetchHash,
      secondFetchHash: previewed.secondFetchHash,
      secondItemId: previewed.secondItemId,
      detail: `${previewed.detail} · refuse-all then re-receive then discard refuse-preview+export lab refused · productionDhtPass false`,
    };
  }

  const exported = await params.quarantine.exportItem({
    itemId: previewed.secondItemId,
    userConsentConfirmed: true,
  });
  const exportRefused = exported.status === "failed";
  if (!exportRefused) {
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
      exportRefused: false,
      firstFetchHash: previewed.firstFetchHash,
      secondFetchHash: previewed.secondFetchHash,
      secondItemId: previewed.secondItemId,
      detail: "Export still ok after discard · refuse-preview+export incomplete · productionDhtPass false · ≠ AV invent",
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
    firstFetchHash: previewed.firstFetchHash,
    secondFetchHash: previewed.secondFetchHash,
    secondItemId: previewed.secondItemId,
    detail: `Receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab · first ${previewed.firstFetchHash?.slice(0, 12)}… · second ${previewed.secondFetchHash?.slice(0, 12)}… · refusedAll · cycled · labDidFetch · discarded · previewRefused · exportRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabSoakResult = Readonly<{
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
  detail: string;
}>;

/** Lab soak: refuse-all → re-receive+fetch → discard → preview+export refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4z-remaster",
    peerProfileId: "g4z-peer",
  });

  const firstPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 171, 172, 173]);
  const firstAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4z-refuse-all-first.png",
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
      detail: firstSent.detail,
    };
  }

  const secondPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 181, 182, 183]);
  const secondAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4z-refuse-all-second.png",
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
      detail: secondSent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab({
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
    detail: proved.detail,
  };
};
