/**
 * G4o — Quarantine receive→fetch→discard→refuse-export lab prove.
 * labDidFetch true · discarded true · exportRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardLab } from "./quarantine-receive-fetch-discard-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseExportLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  exportRefused: boolean;
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → discard → export refused · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseExportLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseExportLabResult> => {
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
      exportRefused: false,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: `${discarded.detail} · refuse-export lab refused · productionDhtPass false`,
    };
  }

  const exported = await params.quarantine.exportItem({
    itemId: discarded.itemId,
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
      labDidFetch: true,
      discarded: true,
      exportRefused: false,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: "Export still ok after discard · refuse-export incomplete · productionDhtPass false · ≠ AV invent",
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
    exportRefused: true,
    fetchHash: discarded.fetchHash,
    itemId: discarded.itemId,
    detail: `Receive→fetch→discard→refuse-export lab · ${discarded.fetchHash?.slice(0, 12)}… · labDidFetch · discarded · exportRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseExportLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  exportRefused: boolean;
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → discard → export refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseExportLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseExportLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4o-remaster",
    peerProfileId: "g4o-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 141, 142, 143]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4o-refuse-export.png",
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
      exportRefused: false,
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
      exportRefused: false,
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseExportLab({
    wire: sent.wire,
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
  });

  if (
    !proved.ok
    || proved.labDidFetch !== true
    || proved.discarded !== true
    || proved.exportRefused !== true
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
    labDidFetch: true,
    discarded: true,
    exportRefused: true,
    detail: proved.detail,
  };
};
