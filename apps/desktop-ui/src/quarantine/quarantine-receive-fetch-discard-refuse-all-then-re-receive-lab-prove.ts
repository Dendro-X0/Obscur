/**
 * G4w — Quarantine receive→fetch→discard→refuse-all then re-receive lab prove.
 * refusedAll true · cycled true · labDidFetch true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab } from "./quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab-prove";
import { proveQuarantineReceiveFetchLab } from "./quarantine-receive-fetch-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  refusedAll: boolean;
  cycled: boolean;
  labDidFetch: boolean;
  firstFetchHash: string | null;
  secondFetchHash: string | null;
  secondItemId: string | null;
  detail: string;
}>;

/** Full refuse-all after discard, then re-receive+fetch a new att-v1 · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLab = async (params: Readonly<{
  firstWire: string;
  secondWire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLabResult> => {
  const refused = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab({
    wire: params.firstWire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  const refusedAll = refused.ok === true
    && refused.previewRefused === true
    && refused.exportRefused === true
    && refused.listRefused === true
    && refused.fetchRefused === true
    && refused.discardRefused === true;
  if (!refusedAll) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: false,
      cycled: false,
      labDidFetch: refused.labDidFetch,
      firstFetchHash: refused.fetchHash,
      secondFetchHash: null,
      secondItemId: null,
      detail: `${refused.detail} · refuse-all then re-receive lab refused · productionDhtPass false`,
    };
  }

  const second = await proveQuarantineReceiveFetchLab({
    wire: params.secondWire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  const cycled = second.ok === true
    && second.labDidFetch === true
    && !!second.fetchHash
    && second.fetchHash !== refused.fetchHash;

  if (!cycled) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: true,
      cycled: false,
      labDidFetch: second.labDidFetch,
      firstFetchHash: refused.fetchHash,
      secondFetchHash: second.fetchHash,
      secondItemId: second.itemId,
      detail: `${second.detail} · refuse-all then re-receive incomplete · productionDhtPass false · ≠ AV invent`,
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
    firstFetchHash: refused.fetchHash,
    secondFetchHash: second.fetchHash,
    secondItemId: second.itemId,
    detail: `Receive→fetch→discard→refuse-all then re-receive lab · first ${refused.fetchHash?.slice(0, 12)}… · second ${second.fetchHash?.slice(0, 12)}… · refusedAll · cycled · labDidFetch · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseAllThenReReceiveLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  refusedAll: boolean;
  cycled: boolean;
  labDidFetch: boolean;
  detail: string;
}>;

/** Lab soak: refuse-all on first blob → peer attach second → remaster re-receive+fetch · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseAllThenReReceiveLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4w-remaster",
    peerProfileId: "g4w-peer",
  });

  const firstPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 51, 52, 53]);
  const firstAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4w-refuse-all-first.png",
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
      detail: firstSent.detail,
    };
  }

  const secondPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 61, 62, 63]);
  const secondAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4w-refuse-all-second.png",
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
      detail: secondSent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLab({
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
    detail: proved.detail,
  };
};
