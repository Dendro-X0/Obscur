/**
 * G4x — Quarantine receive→fetch→discard→refuse-all then re-receive then discard lab prove.
 * refusedAll true · cycled true · labDidFetch true · discarded true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  refusedAll: boolean;
  cycled: boolean;
  labDidFetch: boolean;
  discarded: boolean;
  firstFetchHash: string | null;
  secondFetchHash: string | null;
  secondItemId: string | null;
  detail: string;
}>;

/** Refuse-all then re-receive, then discard the second item · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab = async (params: Readonly<{
  firstWire: string;
  secondWire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabResult> => {
  const cycled = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLab({
    firstWire: params.firstWire,
    secondWire: params.secondWire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  if (
    !cycled.ok
    || cycled.refusedAll !== true
    || cycled.cycled !== true
    || cycled.labDidFetch !== true
    || !cycled.secondItemId
  ) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: cycled.refusedAll,
      cycled: cycled.cycled,
      labDidFetch: cycled.labDidFetch,
      discarded: false,
      firstFetchHash: cycled.firstFetchHash,
      secondFetchHash: cycled.secondFetchHash,
      secondItemId: cycled.secondItemId,
      detail: `${cycled.detail} · refuse-all then re-receive then discard lab refused · productionDhtPass false`,
    };
  }

  const discardedResult = await params.quarantine.discardItem(cycled.secondItemId);
  if (!discardedResult.ok) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: true,
      cycled: true,
      labDidFetch: true,
      discarded: false,
      firstFetchHash: cycled.firstFetchHash,
      secondFetchHash: cycled.secondFetchHash,
      secondItemId: cycled.secondItemId,
      detail: `Discard after re-receive failed (${discardedResult.reason}) · refusedAll · cycled · labDidFetch · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
    };
  }

  const pending = await params.quarantine.listPending();
  const stillListed = pending.some((row) => row.id === cycled.secondItemId);
  if (stillListed) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      refusedAll: true,
      cycled: true,
      labDidFetch: true,
      discarded: false,
      firstFetchHash: cycled.firstFetchHash,
      secondFetchHash: cycled.secondFetchHash,
      secondItemId: cycled.secondItemId,
      detail: "Discard after re-receive incomplete · second item still listed · productionDhtPass false · ≠ AV invent · ≠ system auto-open",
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
    firstFetchHash: cycled.firstFetchHash,
    secondFetchHash: cycled.secondFetchHash,
    secondItemId: cycled.secondItemId,
    detail: `Receive→fetch→discard→refuse-all then re-receive then discard lab · first ${cycled.firstFetchHash?.slice(0, 12)}… · second ${cycled.secondFetchHash?.slice(0, 12)}… · refusedAll · cycled · labDidFetch · discarded · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabSoakResult = Readonly<{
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
  detail: string;
}>;

/** Lab soak: refuse-all → re-receive+fetch → discard second · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4x-remaster",
    peerProfileId: "g4x-peer",
  });

  const firstPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 91, 92, 93]);
  const firstAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4x-refuse-all-first.png",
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
      detail: firstSent.detail,
    };
  }

  const secondPng = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 101, 102, 103]);
  const secondAttached = await active.peerQuarantine.attachBytes({
    fileName: "g4x-refuse-all-second.png",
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
      detail: secondSent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab({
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
    detail: proved.detail,
  };
};
