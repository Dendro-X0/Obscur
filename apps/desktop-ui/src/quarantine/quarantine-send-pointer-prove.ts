/**
 * G4g — Quarantine send-pointer prove (att-v1 encode/decode).
 * liveWireSelfSendClaimable always false · productionDhtPass false · allowSystemOpen false.
 */

import {
  decodeAttachmentWireV1,
  encodeAttachmentWireV1,
} from "../private-trust/attachment-wire-v1";
import type { PrivateTrustMessageAttachment } from "../private-trust/ports";
import { createLabQuarantinePorts, type QuarantineItem } from "./index";

export type ProveQuarantineSendPointerResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  allowSystemOpen: false;
  liveWireSelfSendClaimable: false;
  wire: string | null;
  attachment: PrivateTrustMessageAttachment | null;
  detail: string;
}>;

/** Prove item → att-v1 pointer roundtrip · ≠ live self-send Pass. */
export const proveQuarantineSendPointer = (params: Readonly<{
  item: Pick<
    QuarantineItem,
    "id" | "fileName" | "mimeType" | "contentAvailabilityState" | "byteLength" | "allowSystemOpen"
  >;
}>): ProveQuarantineSendPointerResult => {
  const id = params.item.id.trim().toLowerCase();
  if (!id || !/^[a-f0-9]{16,128}$/.test(id)) {
    return {
      ok: false,
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireSelfSendClaimable: false,
      wire: null,
      attachment: null,
      detail: "Content hash id required · wire self-send Pass not claimed · productionDhtPass false",
    };
  }

  if (params.item.allowSystemOpen !== false) {
    return {
      ok: false,
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireSelfSendClaimable: false,
      wire: null,
      attachment: null,
      detail: "allowSystemOpen must stay false · wire self-send Pass not claimed · productionDhtPass false",
    };
  }

  const attachment: PrivateTrustMessageAttachment = {
    quarantineItemId: id,
    fileName: params.item.fileName,
    mimeType: params.item.mimeType,
    contentAvailabilityState: params.item.contentAvailabilityState,
    byteLength: params.item.byteLength,
  };
  const wire = encodeAttachmentWireV1(attachment);
  const decoded = decodeAttachmentWireV1(wire);
  const ok = decoded !== null
    && decoded.quarantineItemId === id
    && decoded.fileName === attachment.fileName
    && decoded.byteLength === attachment.byteLength;

  return {
    ok,
    productionDhtPass: false,
    allowSystemOpen: false,
    liveWireSelfSendClaimable: false,
    wire: ok ? wire : null,
    attachment: ok ? decoded : null,
    detail: ok
      ? `Send pointer proved · ${params.item.fileName} · wire self-send Pass not claimed · productionDhtPass false · ≠ AV invent`
      : `Send pointer incomplete · wire self-send Pass not claimed · productionDhtPass false · ≠ AV invent`,
  };
};

export type QuarantineSendPointerSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  allowSystemOpen: false;
  liveWireSelfSendClaimable: false;
  detail: string;
}>;

/** Lab soak: attach → prove att-v1 pointer · Pass flags stay false. */
export const runQuarantineSendPointerLabSoak = async (): Promise<QuarantineSendPointerSoakResult> => {
  const quarantine = createLabQuarantinePorts({
    profileId: "g4g-pointer",
    saveAs: () => true,
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 15, 16, 17]);
  const attached = await quarantine.attachBytes({
    fileName: "g4g-pointer.png",
    mimeType: "image/png",
    bytes: png,
  });

  if (!attached.ok) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireSelfSendClaimable: false,
      detail: "Attach failed · wire self-send Pass not claimed · productionDhtPass false",
    };
  }

  const proved = proveQuarantineSendPointer({ item: attached.item });
  if (
    !proved.ok
    || proved.productionDhtPass !== false
    || proved.allowSystemOpen !== false
    || proved.liveWireSelfSendClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      allowSystemOpen: false,
      liveWireSelfSendClaimable: false,
      detail: proved.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    productionDhtPass: false,
    allowSystemOpen: false,
    liveWireSelfSendClaimable: false,
    detail: proved.detail,
  };
};
