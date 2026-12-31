/**
 * G4y — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab prove.
 * refusedAll true · cycled true · labDidFetch true · discarded true · previewRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabResult = Readonly<{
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
  firstFetchHash: string | null;
  secondFetchHash: string | null;
  secondItemId: string | null;
  detail: string;
}>;

/** Refuse-all then re-receive then discard, then preview refused on second item · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab = async (params: Readonly<{
  firstWire: string;
  secondWire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabResult> => {
  const discarded = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab({
    firstWire: params.firstWire,
    secondWire: params.secondWire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  if (
    !discarded.ok
    || discarded.refusedAll !== true
    || discarded.cycled !== true
    || discarded.labDidFetch !== true
    || discarded.discarded !== true
    || !discarded.secondItemId
  ) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: discarded.refusedAll,
      cycled: discarded.cycled,
      labDidFetch: discarded.labDidFetch,
      discarded: discarded.discarded,
      previewRefused: false,
      firstFetchHash: discarded.firstFetchHash,
      secondFetchHash: discarded.secondFetchHash,
      secondItemId: discarded.secondItemId,
      detail: `${discarded.detail} · refuse-all then re-receive then discard refuse-preview lab refused · productionDhtPass false`,
    };
  }

  const preview = await params.quarantine.createPreviewObjectUrl(discarded.secondItemId);
  const previewRefused = preview.ok === false;
  if (!previewRefused) {
    params.quarantine.revokePreviewObjectUrl(preview.objectUrl);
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
      previewRefused: false,
      firstFetchHash: discarded.firstFetchHash,
      secondFetchHash: discarded.secondFetchHash,
      secondItemId: discarded.secondItemId,
      detail: "Preview still ok after discard · refuse-preview incomplete · productionDhtPass false · ≠ AV invent",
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
    firstFetchHash: discarded.firstFetchHash,
    secondFetchHash: discarded.secondFetchHash,
    secondItemId: discarded.secondItemId,
    detail: `Receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab · first ${discarded.firstFetchHash?.slice(0, 12)}… · second ${discarded.secondFetchHash?.slice(0, 12)}… · refusedAll · cycled · labDidFetch · discarded · previewRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabSoakResult = Readonly<{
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
  detail: string;
}>;

/** Lab soak: refuse-all → re-receive+fetch → discard → preview refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4y-remaster",
    peerProfileId: "g4y-peer",
  });

  const firstPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 131, 132, 133]);
  const firstAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4y-refuse-all-first.png",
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
      detail: firstSent.detail,
    };
  }

  const secondPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 141, 142, 143]);
  const secondAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4y-refuse-all-second.png",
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
      detail: secondSent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab({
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
    detail: proved.detail,
  };
};
