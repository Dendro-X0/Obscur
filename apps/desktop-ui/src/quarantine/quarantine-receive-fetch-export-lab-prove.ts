/**
 * G4k — Quarantine receive→fetch→export lab prove (G4j fetch + G4f export consent).
 * labDidFetch true · exportedWithConsent true on success · productionDhtPass false · allowSystemOpen false.
 */

import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineExportConsent } from "./quarantine-export-consent-prove";
import { proveQuarantineReceiveFetchLab } from "./quarantine-receive-fetch-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchExportLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  exportedWithConsent: boolean;
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → lab fetch → export consent · ≠ production DHT / AV invent. */
export const proveQuarantineReceiveFetchExportLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchExportLabResult> => {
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
      exportedWithConsent: false,
      fetchHash: fetched.fetchHash,
      itemId: fetched.itemId,
      detail: `${fetched.detail} · export lab refused · productionDhtPass false`,
    };
  }

  const pending = await params.quarantine.listPending();
  const item = pending.find((row) => row.id === fetched.itemId) ?? null;
  if (!item) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: true,
      exportedWithConsent: false,
      fetchHash: fetched.fetchHash,
      itemId: fetched.itemId,
      detail: "Fetched item missing from quarantine · export lab refused · productionDhtPass false · ≠ AV invent",
    };
  }

  const exported = await proveQuarantineExportConsent({
    quarantine: params.quarantine,
    item,
  });
  if (
    !exported.ok
    || exported.savedWithConsent !== true
    || exported.productionDhtPass !== false
    || exported.allowSystemOpen !== false
  ) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: true,
      exportedWithConsent: exported.savedWithConsent,
      fetchHash: fetched.fetchHash,
      itemId: fetched.itemId,
      detail: `${exported.detail} · receive→fetch→export incomplete · productionDhtPass false`,
    };
  }

  return {
    ok: true,
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    labDidFetch: true,
    exportedWithConsent: true,
    fetchHash: fetched.fetchHash,
    itemId: fetched.itemId,
    detail: `Receive→fetch→export lab · ${fetched.fetchHash?.slice(0, 12)}… · labDidFetch · export consent · productionDhtPass false · ≠ AV invent · ≠ system auto-open`,
  };
};

export type QuarantineReceiveFetchExportLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  exportedWithConsent: boolean;
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster fetch → export consent · Pass flags stay false. */
export const runQuarantineReceiveFetchExportLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchExportLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4k-remaster",
    peerProfileId: "g4k-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 61, 62, 63]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4k-export.png",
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
      exportedWithConsent: false,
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
      exportedWithConsent: false,
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchExportLab({
    wire: sent.wire,
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
  });

  if (
    !proved.ok
    || proved.labDidFetch !== true
    || proved.exportedWithConsent !== true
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
      exportedWithConsent: proved.exportedWithConsent,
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
    exportedWithConsent: true,
    detail: proved.detail,
  };
};
