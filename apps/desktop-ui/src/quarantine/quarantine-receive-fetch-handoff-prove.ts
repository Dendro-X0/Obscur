/**
 * G4i — Quarantine receive→fetch-hash handoff prove.
 * didNotFetch always true · productionDhtPass false · liveWireReceiveClaimable false · allowSystemOpen false.
 */

import { createLabQuarantinePorts } from "./index";
import { proveQuarantineReceivePointer } from "./quarantine-receive-pointer-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceiveFetchHandoffResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  didNotFetch: true;
  fetchHash: string | null;
  detail: string;
}>;

/** Receive att-v1 → extract fetch-ready hash · ≠ DHT fetch invent. */
export const proveQuarantineReceiveFetchHandoff = (params: Readonly<{
  wire: string;
}>): ProveQuarantineReceiveFetchHandoffResult => {
  const received = proveQuarantineReceivePointer({ wire: params.wire });
  if (
    !received.ok
    || !received.attachment
    || received.productionDhtPass !== false
    || received.liveWireReceiveClaimable !== false
    || received.allowSystemOpen !== false
  ) {
    return {
      ok: false,
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      didNotFetch: true,
      fetchHash: null,
      detail: `${received.detail} · fetch handoff refused · did not fetch · productionDhtPass false`,
    };
  }

  const fetchHash = received.attachment.quarantineItemId.trim().toLowerCase();
  return {
    ok: true,
    productionDhtPass: false,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    didNotFetch: true,
    fetchHash,
    detail: `Receive→fetch-hash handoff ready · ${fetchHash.slice(0, 12)}… · did not fetch · productionDhtPass false · wire receive Pass not claimed · ≠ AV invent`,
  };
};

export type QuarantineReceiveFetchHandoffSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  didNotFetch: true;
  detail: string;
}>;

/** Lab soak: attach → send encode → receive→fetch handoff · Pass flags stay false. */
export const runQuarantineReceiveFetchHandoffLabSoak = async (): Promise<QuarantineReceiveFetchHandoffSoakResult> => {
  const quarantine = createLabQuarantinePorts({
    profileId: "g4i-handoff",
    saveAs: () => true,
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 31, 32, 33]);
  const attached = await quarantine.attachBytes({
    fileName: "g4i-handoff.png",
    mimeType: "image/png",
    bytes: png,
  });

  if (!attached.ok) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      didNotFetch: true,
      detail: "Attach failed · did not fetch · productionDhtPass false",
    };
  }

  const sent = proveQuarantineSendPointer({ item: attached.item });
  if (!sent.ok || !sent.wire) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      didNotFetch: true,
      detail: sent.detail,
    };
  }

  const handoff = proveQuarantineReceiveFetchHandoff({ wire: sent.wire });
  if (
    !handoff.ok
    || handoff.fetchHash !== attached.item.id
    || handoff.didNotFetch !== true
    || handoff.productionDhtPass !== false
    || handoff.liveWireReceiveClaimable !== false
    || handoff.allowSystemOpen !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      didNotFetch: true,
      detail: handoff.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    productionDhtPass: false,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    didNotFetch: true,
    detail: handoff.detail,
  };
};
