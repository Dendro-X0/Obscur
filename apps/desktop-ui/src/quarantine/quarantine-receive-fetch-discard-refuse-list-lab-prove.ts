/**
 * G4r — Quarantine receive→fetch→discard→refuse-list lab prove.
 * labDidFetch true · discarded true · listRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardLab } from "./quarantine-receive-fetch-discard-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseListLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  listRefused: boolean;
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → discard → listPending omits item · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseListLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseListLabResult> => {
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
      listRefused: false,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: `${discarded.detail} · refuse-list lab refused · productionDhtPass false`,
    };
  }

  const pending = await params.quarantine.listPending();
  const listRefused = !pending.some((row) => row.id === discarded.itemId);
  if (!listRefused) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: true,
      discarded: true,
      listRefused: false,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: "Discarded item still listed · refuse-list incomplete · productionDhtPass false · ≠ AV invent",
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
    listRefused: true,
    fetchHash: discarded.fetchHash,
    itemId: discarded.itemId,
    detail: `Receive→fetch→discard→refuse-list lab · ${discarded.fetchHash?.slice(0, 12)}… · labDidFetch · discarded · listRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseListLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  listRefused: boolean;
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → discard → list omits item · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseListLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseListLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4r-remaster",
    peerProfileId: "g4r-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 201, 202, 203]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4r-refuse-list.png",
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
      listRefused: false,
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseListLab({
    wire: sent.wire,
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
  });

  if (
    !proved.ok
    || proved.labDidFetch !== true
    || proved.discarded !== true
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
    listRefused: true,
    detail: proved.detail,
  };
};
