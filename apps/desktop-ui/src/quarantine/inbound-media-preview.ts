/**
 * M1d / Storage S3 parity — inbound media preview gate (remaster).
 *
 * @see specs/backend/m1d-quarantine-remaster-ui-design-2026-11.md
 */

import { evaluateInboundMediaPolicy } from "./inbound-media-policy";

export type InboundMediaPreviewInput = Readonly<{
  contentAvailabilityState?: string | null;
  mimeType?: string | null;
  fileName?: string | null;
  byteLength?: number | null;
}>;

/**
 * Whether UI may create a blob:/data: preview for inbound attachment bytes.
 * Explicit export is S4 (not this gate).
 */
export const shouldAllowInboundMediaPreview = (
  input: InboundMediaPreviewInput,
): boolean => {
  const availability = (input.contentAvailabilityState ?? "").trim().toLowerCase();
  if (availability === "quarantined" || availability === "deleted") {
    return false;
  }
  const policy = evaluateInboundMediaPolicy({
    mimeType: input.mimeType,
    fileName: input.fileName,
    byteLength: input.byteLength,
  });
  return policy.ok === true;
};

/**
 * Create a blob: object URL only when preview is allowed.
 * Caller must revoke via URL.revokeObjectURL.
 */
export const createInboundMediaPreviewObjectUrl = (
  blob: Blob,
  input?: Omit<InboundMediaPreviewInput, "byteLength" | "mimeType"> & Readonly<{
    mimeType?: string | null;
    fileName?: string | null;
  }>,
): string | null => {
  const mimeType = input?.mimeType ?? blob.type;
  if (!shouldAllowInboundMediaPreview({
    contentAvailabilityState: input?.contentAvailabilityState,
    mimeType,
    fileName: input?.fileName,
    byteLength: blob.size,
  })) {
    return null;
  }
  return URL.createObjectURL(blob);
};
