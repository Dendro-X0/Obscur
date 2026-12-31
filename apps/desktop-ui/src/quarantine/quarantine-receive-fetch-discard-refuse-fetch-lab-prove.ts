/**
 * G4p — Quarantine receive→fetch→discard→refuse-fetch lab prove.
 * labDidFetch true · discarded true · fetchRefused true · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchDiscardLab } from "./quarantine-receive-fetch-discard-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchDiscardRefuseFetchLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  fetchRefused: boolean;
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → discard → local fetch refused · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchDiscardRefuseFetchLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchDiscardRefuseFetchLabResult> => {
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
      fetchRefused: false,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: `${discarded.detail} · refuse-fetch lab refused · productionDhtPass false`,
    };
  }

  const stillHas = await params.quarantine.hasItem(discarded.itemId);
  const bytes = await params.quarantine.readBytesById(discarded.itemId);
  const fetchRefused = stillHas === false && bytes === null;
  if (!fetchRefused) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: true,
      discarded: true,
      fetchRefused: false,
      fetchHash: discarded.fetchHash,
      itemId: discarded.itemId,
      detail: "Local CAS still readable after discard · refuse-fetch incomplete · productionDhtPass false · ≠ AV invent",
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
    fetchRefused: true,
    fetchHash: discarded.fetchHash,
    itemId: discarded.itemId,
    detail: `Receive→fetch→discard→refuse-fetch lab · ${discarded.fetchHash?.slice(0, 12)}… · labDidFetch · discarded · fetchRefused · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchDiscardRefuseFetchLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  discarded: boolean;
  fetchRefused: boolean;
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → discard → local fetch refused · Pass flags stay false. */
export const runQuarantineReceiveFetchDiscardRefuseFetchLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchDiscardRefuseFetchLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4p-remaster",
    peerProfileId: "g4p-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 161, 162, 163]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4p-refuse-fetch.png",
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
      fetchRefused: false,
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
      fetchRefused: false,
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchDiscardRefuseFetchLab({
    wire: sent.wire,
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
  });

  if (
    !proved.ok
    || proved.labDidFetch !== true
    || proved.discarded !== true
    || proved.fetchRefused !== true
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
    labDidFetch: true,
    discarded: true,
    fetchRefused: true,
    detail: proved.detail,
  };
};
