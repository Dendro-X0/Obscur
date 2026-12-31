/**
 * G4c-wire live — T3 plaintext marker for quarantine CAS pointer.
 * Peer blob fetch is a sibling cut (cas-blob-ports · verify:g4-cas) · no @/app/features.
 */

import type { PrivateTrustMessageAttachment } from "./ports";

export const ATTACHMENT_WIRE_V1_PREFIX = "obscur-att-v1:";

export type AttachmentWireV1Payload = Readonly<{
  v: 1;
  quarantineItemId: string;
  fileName: string;
  mimeType: string;
  contentAvailabilityState: "available" | "quarantined";
  byteLength: number;
}>;

export const encodeAttachmentWireV1 = (
  attachment: PrivateTrustMessageAttachment,
): string => {
  const payload: AttachmentWireV1Payload = {
    v: 1,
    quarantineItemId: attachment.quarantineItemId.trim(),
    fileName: attachment.fileName.trim() || "attachment.bin",
    mimeType: attachment.mimeType.trim() || "application/octet-stream",
    contentAvailabilityState: attachment.contentAvailabilityState,
    byteLength: Number.isFinite(attachment.byteLength) ? attachment.byteLength : 0,
  };
  return `${ATTACHMENT_WIRE_V1_PREFIX}${JSON.stringify(payload)}`;
};

export const decodeAttachmentWireV1 = (
  body: string,
): PrivateTrustMessageAttachment | null => {
  const trimmed = body.trim();
  if (!trimmed.startsWith(ATTACHMENT_WIRE_V1_PREFIX)) {
    return null;
  }
  const raw = trimmed.slice(ATTACHMENT_WIRE_V1_PREFIX.length);
  try {
    const parsed = JSON.parse(raw) as Partial<AttachmentWireV1Payload>;
    if (parsed.v !== 1 || typeof parsed.quarantineItemId !== "string") {
      return null;
    }
    const id = parsed.quarantineItemId.trim();
    if (!id) {
      return null;
    }
    const state = parsed.contentAvailabilityState === "quarantined"
      ? "quarantined"
      : "available";
    return {
      quarantineItemId: id,
      fileName: typeof parsed.fileName === "string" && parsed.fileName.trim()
        ? parsed.fileName.trim()
        : "attachment.bin",
      mimeType: typeof parsed.mimeType === "string" && parsed.mimeType.trim()
        ? parsed.mimeType.trim()
        : "application/octet-stream",
      contentAvailabilityState: state,
      byteLength: typeof parsed.byteLength === "number" && Number.isFinite(parsed.byteLength)
        ? parsed.byteLength
        : 0,
    };
  } catch {
    return null;
  }
};

/** Preview text for thread list when body is an attachment marker. */
export const attachmentWirePreview = (
  attachment: PrivateTrustMessageAttachment,
): string => `Attachment: ${attachment.fileName}`;
