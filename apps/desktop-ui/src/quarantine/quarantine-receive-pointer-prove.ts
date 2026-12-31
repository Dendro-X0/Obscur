/**
 * G4h — Quarantine receive-pointer prove (att-v1 decode/ingest shape).
 * liveWireReceiveClaimable always false · productionDhtPass false · allowSystemOpen false.
 */

import { decodeAttachmentWireV1 } from "../private-trust/attachment-wire-v1";
import type { PrivateTrustMessageAttachment } from "../private-trust/ports";
import { createLabQuarantinePorts } from "./index";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

export type ProveQuarantineReceivePointerResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  attachment: PrivateTrustMessageAttachment | null;
  detail: string;
}>;

/** Prove wire → attachment shape · ≠ live wire receive Pass · ≠ DHT fetch. */
export const proveQuarantineReceivePointer = (params: Readonly<{
  wire: string;
}>): ProveQuarantineReceivePointerResult => {
  const wire = params.wire.trim();
  if (!wire) {
    return {
      ok: false,
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      attachment: null,
      detail: "att-v1 wire required · wire receive Pass not claimed · productionDhtPass false",
    };
  }

  const decoded = decodeAttachmentWireV1(wire);
  if (!decoded) {
    return {
      ok: false,
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      attachment: null,
      detail: "Invalid att-v1 wire · wire receive Pass not claimed · productionDhtPass false · ≠ AV invent",
    };
  }

  const id = decoded.quarantineItemId.trim().toLowerCase();
  if (!id || !/^[a-f0-9]{16,128}$/.test(id)) {
    return {
      ok: false,
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      attachment: null,
      detail: "Decoded hash id invalid · wire receive Pass not claimed · productionDhtPass false",
    };
  }

  return {
    ok: true,
    productionDhtPass: false,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    attachment: {
      ...decoded,
      quarantineItemId: id,
    },
    detail: `Receive pointer proved · ${decoded.fileName} · wire receive Pass not claimed · productionDhtPass false · ≠ DHT fetch · ≠ AV invent`,
  };
};

export type QuarantineReceivePointerSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  allowSystemOpen: false;
  liveWireReceiveClaimable: false;
  detail: string;
}>;

/** Lab soak: attach → send encode → receive decode · Pass flags stay false. */
export const runQuarantineReceivePointerLabSoak = async (): Promise<QuarantineReceivePointerSoakResult> => {
  const quarantine = createLabQuarantinePorts({
    profileId: "g4h-pointer",
    saveAs: () => true,
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 21, 22, 23]);
  const attached = await quarantine.attachBytes({
    fileName: "g4h-pointer.png",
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
      detail: "Attach failed · wire receive Pass not claimed · productionDhtPass false",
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
      detail: sent.detail,
    };
  }

  const received = proveQuarantineReceivePointer({ wire: sent.wire });
  if (
    !received.ok
    || received.productionDhtPass !== false
    || received.allowSystemOpen !== false
    || received.liveWireReceiveClaimable !== false
    || received.attachment?.quarantineItemId !== attached.item.id
  ) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireReceiveClaimable: false,
      detail: received.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    productionDhtPass: false,
    allowSystemOpen: false,
    liveWireReceiveClaimable: false,
    detail: received.detail,
  };
};
