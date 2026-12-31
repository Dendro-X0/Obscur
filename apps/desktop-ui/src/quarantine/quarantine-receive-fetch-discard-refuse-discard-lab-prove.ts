/**
 * G4q — Quarantine receive→fetch→discard→refuse-discard lab prove.
 * labDidFetch true · discarded true · discardRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardLab } from "./quarantine-receive-fetch-discard-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseDiscardLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  discardRefused: boolean;
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → discard → second discard refused · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseDiscardLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseDiscardLabResult> => {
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
      discardRefused: false,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: `${discarded.detail} · refuse-discard lab refused · productionDhtPass false`,
    };
  }

  const second = await params.quarantine.discardItem(discarded.itemId);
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
      discardRefused: false,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: "Second discard still ok · refuse-discard incomplete · productionDhtPass false · ≠ AV invent",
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
    discardRefused: true,
    fetchHash: discarded.fetchHash,
    itemId: discarded.itemId,
    detail: `Receive→fetch→discard→refuse-discard lab · ${discarded.fetchHash?.slice(0, 12)}… · labDidFetch · discarded · discardRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseDiscardLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  discardRefused: boolean;
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → discard → second discard refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseDiscardLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseDiscardLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4q-remaster",
    peerProfileId: "g4q-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 181, 182, 183]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4q-refuse-discard.png",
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
      discardRefused: false,
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseDiscardLab({
    wire: sent.wire,
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
  });

  if (
    !proved.ok
    || proved.labDidFetch !== true
    || proved.discarded !== true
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
    discardRefused: true,
    detail: proved.detail,
  };
};
