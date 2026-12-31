/**
 * M1d / Storage S4 parity — export consent gate (remaster).
 * Preview may be denied while export is allowed only after userConsentConfirmed.
 * Never auto-opens with the OS shell.
 *
 * @see specs/backend/m1d-quarantine-remaster-ui-design-2026-11.md
 */

import { shouldAllowInboundMediaPreview } from "./inbound-media-preview";

export type InboundMediaExportConsentInput = Readonly<{
  contentAvailabilityState?: string | null;
  mimeType?: string | null;
  fileName?: string | null;
  byteLength?: number | null;
}>;

/**
 * Quarantined or preview-denied attachments always require an explicit confirm dialog
 * before bytes leave the sandbox (download / save-as).
 */
export const requiresInboundMediaExportConfirm = (
  input: InboundMediaExportConsentInput,
): boolean => {
  const availability = (input.contentAvailabilityState ?? "").trim().toLowerCase();
  if (availability === "quarantined") {
    return true;
  }
  return !shouldAllowInboundMediaPreview(input);
};
