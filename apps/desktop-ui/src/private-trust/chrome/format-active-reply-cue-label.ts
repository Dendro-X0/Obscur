/**
 * U41 — presentational active reply-cue summary label.
 * ≠ Soft L3 invent · ≠ multiparty reply Pass · ≠ Tor Verified.
 */

export const formatActiveReplyCueLabel = (
  active: boolean | null | undefined,
): string => {
  if (active !== true) {
    return "";
  }
  return "Replying";
};
