/**
 * R119 / SFI8 — remaster call end reason honesty.
 * Soft L3 hung-dial invent / conference invent not claimed.
 * Stranger face uses product copy without invent laundry.
 */

export type VoiceCallEndReason =
  | "user_ended"
  | "declined"
  | "ring_timeout"
  | "media_failed";

export type VoiceCallEndReasonHonestyOptions = Readonly<{
  /** SFI8 — omit Soft L3 invent laundry on demoFace. */
  strangerFace?: boolean;
}>;

export const voiceCallEndReasonHonesty = (
  reason: VoiceCallEndReason | null | undefined,
  options?: VoiceCallEndReasonHonestyOptions,
): string | null => {
  const stranger = options?.strangerFace === true;
  switch (reason) {
    case "user_ended":
      return stranger
        ? "Ended by you"
        : "Ended by you · Soft L3 hung-dial invent not claimed";
    case "declined":
      return stranger
        ? "Declined"
        : "Declined · Soft L3 hung-dial invent not claimed";
    case "ring_timeout":
      return stranger
        ? "No answer"
        : "Ring timed out locally · Soft L3 hung-dial invent not claimed";
    case "media_failed":
      return stranger
        ? "Media unavailable"
        : "Media unavailable · Soft L3 hung-dial invent not claimed";
    default:
      return null;
  }
};
