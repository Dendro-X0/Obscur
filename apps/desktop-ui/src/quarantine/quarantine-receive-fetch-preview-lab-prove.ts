/**
 * G4l — Quarantine receive→fetch→preview lab prove (G4j fetch + sandboxed preview).
 * labDidFetch true · previewOk true on success · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchLab } from "./quarantine-receive-fetch-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchPreviewLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  previewOk: boolean;
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → sandboxed preview · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchPreviewLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchPreviewLabResult> => {
  const fetched = await proveQuarantineReceiveFetchLab({
    wire: params.wire,
    quarantine: params.quarantine,
    transport: params.transport,
  });
  if (!fetched.ok || !fetched.itemId || fetched.labDidFetch !== true) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: fetched.labDidFetch,
      previewOk: false,
      fetchHash: fetched.fetchHash,
      itemId: fetched.itemId,
      detail: `${fetched.detail} · preview lab refused · productionDhtPass false`,
    };
  }

  const preview = await params.quarantine.createPreviewObjectUrl(fetched.itemId);
  if (!preview.ok) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: true,
      previewOk: false,
      fetchHash: fetched.fetchHash,
      itemId: fetched.itemId,
      detail: `Preview failed (${preview.reason}) · labDidFetch · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
    };
  }

  params.quarantine.revokePreviewObjectUrl(preview.objectUrl);

  return {
    ok: true,
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    labDidFetch: true,
    previewOk: true,
    fetchHash: fetched.fetchHash,
    itemId: fetched.itemId,
    detail: `Receive→fetch→preview lab · ${fetched.fetchHash?.slice(0, 12)}… · labDidFetch · previewOk · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchPreviewLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  previewOk: boolean;
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → preview · Pass flags stay false. */
export const runQuarantineReceiveFetchPreviewLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchPreviewLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4l-remaster",
    peerProfileId: "g4l-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 81, 82, 83]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4l-preview.png",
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
      previewOk: false,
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
      previewOk: false,
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchPreviewLab({
    wire: sent.wire,
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
  });

  if (
    !proved.ok
    || proved.labDidFetch !== true
    || proved.previewOk !== true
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
      previewOk: proved.previewOk,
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
    previewOk: true,
    detail: proved.detail,
  };
};
