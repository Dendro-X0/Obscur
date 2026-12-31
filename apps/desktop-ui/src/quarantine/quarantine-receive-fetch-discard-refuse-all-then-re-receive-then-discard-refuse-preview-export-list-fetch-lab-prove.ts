/**
 * G4ab — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab prove.
 * refusedAll true · cycled true · labDidFetch true · discarded true · previewRefused true · exportRefused true · listRefused true · fetchRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabResult = Readonly<{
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
  fetchRefused: boolean;
  firstFetchHash: string | null;
  secondFetchHash: string | null;
  secondItemId: string | null;
  detail: string;
}>;

/** Refuse-all then re-receive then discard→refuse-preview+export+list, then local fetch refused · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab = async (params: Readonly<{
  firstWire: string;
  secondWire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabResult> => {
  const listed = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab({
    firstWire: params.firstWire,
    secondWire: params.secondWire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  if (
    !listed.ok
    || listed.refusedAll !== true
    || listed.cycled !== true
    || listed.labDidFetch !== true
    || listed.discarded !== true
    || listed.previewRefused !== true
    || listed.exportRefused !== true
    || listed.listRefused !== true
    || !listed.secondItemId
  ) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: listed.refusedAll,
      cycled: listed.cycled,
      labDidFetch: listed.labDidFetch,
      discarded: listed.discarded,
      previewRefused: listed.previewRefused,
      exportRefused: listed.exportRefused,
      listRefused: listed.listRefused,
      fetchRefused: false,
      firstFetchHash: listed.firstFetchHash,
      secondFetchHash: listed.secondFetchHash,
      secondItemId: listed.secondItemId,
      detail: `${listed.detail} · refuse-all then re-receive then discard refuse-preview+export+list+fetch lab refused · productionDhtPass false`,
    };
  }

  const stillHas = await params.quarantine.hasItem(listed.secondItemId);
  const bytes = await params.quarantine.readBytesById(listed.secondItemId);
  const fetchRefused = stillHas === false && bytes === null;
  if (!fetchRefused) {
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
      listRefused: true,
      fetchRefused: false,
      firstFetchHash: listed.firstFetchHash,
      secondFetchHash: listed.secondFetchHash,
      secondItemId: listed.secondItemId,
      detail: "Local CAS still readable after preview+export+list refuse · refuse-preview+export+list+fetch incomplete · productionDhtPass false · ≠ AV invent",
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
    fetchRefused: true,
    firstFetchHash: listed.firstFetchHash,
    secondFetchHash: listed.secondFetchHash,
    secondItemId: listed.secondItemId,
    detail: `Receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab · first ${listed.firstFetchHash?.slice(0, 12)}… · second ${listed.secondFetchHash?.slice(0, 12)}… · refusedAll · cycled · labDidFetch · discarded · previewRefused · exportRefused · listRefused · fetchRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabSoakResult = Readonly<{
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
  fetchRefused: boolean;
  detail: string;
}>;

/** Lab soak: refuse-all → re-receive+fetch → discard → preview+export+list refused + local fetch refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4ab-remaster",
    peerProfileId: "g4ab-peer",
  });

  const firstPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 171, 172, 173]);
  const firstAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4ab-refuse-all-first.png",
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
      fetchRefused: false,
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
      fetchRefused: false,
      detail: firstSent.detail,
    };
  }

  const secondPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 181, 182, 183]);
  const secondAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4ab-refuse-all-second.png",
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
      fetchRefused: false,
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
      fetchRefused: false,
      detail: secondSent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab({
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
    || proved.fetchRefused !== true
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
    refusedAll: true,
    cycled: true,
    labDidFetch: true,
    discarded: true,
    previewRefused: true,
    exportRefused: true,
    listRefused: true,
    fetchRefused: true,
    detail: proved.detail,
  };
};
