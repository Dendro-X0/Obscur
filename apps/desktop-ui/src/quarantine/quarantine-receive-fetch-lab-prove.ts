/**
 * G4j — Quarantine receive→fetch lab prove (handoff → remaster Fetch-by-hash).
 * labDidFetch true on success · productionDhtPass false · dhtUnsupportedThisRelease true · allowSystemOpen false.
 */

import {
  fetchRemasterCasBlobByContentHash,
} from "../private-trust/remaster-cas-fetch-by-hash";
import {
  createRemasterFileTransferWire,
  type RemasterFileTransferWire,
} from "../private-trust/remaster-file-transfer-wire";
import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import type { QuarantinePorts } from "./ports";
import { proveQuarantineReceiveFetchHandoff } from "./quarantine-receive-fetch-handoff-prove";
import { proveQuarantineReceivePointer } from "./quarantine-receive-pointer-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchLabResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  fetchHash: string | null;
  itemId: string | null;
  detail: string;
}>;

/** Receive att-v1 → handoff → lab remaster fetch · ≠ production DHT Pass. */
export const proveQuarantineReceiveFetchLab = async (params: Readonly<{
  wire: string;
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
}>): Promise<ProveQuarantineReceiveFetchLabResult> => {
  const handoff = proveQuarantineReceiveFetchHandoff({ wire: params.wire });
  if (!handoff.ok || !handoff.fetchHash) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: false,
      fetchHash: null,
      itemId: null,
      detail: `${handoff.detail} · lab fetch refused · productionDhtPass false`,
    };
  }

  const decoded = proveQuarantineReceivePointer({ wire: params.wire });
  const fetched = await fetchRemasterCasBlobByContentHash({
    quarantine: params.quarantine,
    transport: params.transport,
    contentHash: handoff.fetchHash,
    fileName: decoded.attachment?.fileName,
    mimeType: decoded.attachment?.mimeType,
    byteLength: decoded.attachment?.byteLength,
  });

  if (!fetched.ok || !fetched.verifiedHash) {
    return {
      ok: false,
      productionDhtPass: false,
      dhtUnsupportedThisRelease: true,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      labDidFetch: false,
      fetchHash: handoff.fetchHash,
      itemId: null,
      detail: `${fetched.detail} · lab fetch incomplete · productionDhtPass false`,
    };
  }

  return {
    ok: true,
    productionDhtPass: false,
    dhtUnsupportedThisRelease: true,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    labDidFetch: true,
    fetchHash: handoff.fetchHash,
    itemId: fetched.itemId,
    detail: `Receive→fetch lab · ${handoff.fetchHash.slice(0, 12)}… · labDidFetch · productionDhtPass false · DHT unsupported this release · ≠ AV invent`,
  };
};

export type QuarantineReceiveFetchLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  dhtUnsupportedThisRelease: true;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  labDidFetch: boolean;
  detail: string;
}>;

/** Lab soak: peer attach → send → remaster receive→fetch lab · Pass flags stay false. */
export const runQuarantineReceiveFetchLabSoak = async (
  wire?: RemasterFileTransferWire,
): Promise<QuarantineReceiveFetchLabSoakResult> => {
  const active = wire ?? createRemasterFileTransferWire({
    remasterProfileId: "g4j-remaster",
    peerProfileId: "g4j-peer",
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 41, 42, 43]);
  const attached = await active.peerQuarantine.attachBytes({
    fileName: "g4j-lab.png",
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
      detail: "Peer attach failed · productionDhtPass false · DHT unsupported this release",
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
      detail: sent.detail,
    };
  }

  const proved = await proveQuarantineReceiveFetchLab({
    wire: sent.wire,
    quarantine: active.remasterQuarantine,
    transport: active.remasterFetchTransport,
  });

  if (
    !proved.ok
    || proved.labDidFetch !== true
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
    detail: proved.detail,
  };
};
