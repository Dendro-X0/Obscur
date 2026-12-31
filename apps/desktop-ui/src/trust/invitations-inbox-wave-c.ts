/**
 * Wave C — Invitations inbox consent helpers.
 * Pending CRM only · ≠ Soft L3 invent · ≠ auto-accept · ≠ directory Pass.
 */

export const INVITATIONS_INBOX_WAVE_C_STAMP = "iiwc" as const;

const HEX = /^[0-9a-f]+$/i;

/** Chunked pubkey for visual verify (offline compare). */
export const formatPubkeyFingerprint = (pubkey: string): string => {
  const hex = pubkey.trim().toLowerCase().replace(/^0x/, "");
  if (!hex || !HEX.test(hex)) {
    return pubkey.trim();
  }
  const chunks = hex.match(/.{1,4}/g) ?? [hex];
  return chunks.join(" ");
};

/** Compact cue: first 4 groups · last 2 groups. */
export const formatPubkeyFingerprintCue = (pubkey: string): string => {
  const full = formatPubkeyFingerprint(pubkey);
  const parts = full.split(" ").filter(Boolean);
  if (parts.length <= 6) {
    return full;
  }
  return `${parts.slice(0, 4).join(" ")} ··· ${parts.slice(-2).join(" ")}`;
};

export const invitationsInboxHonesty = (): string => (
  "Accept only people you recognize · Soft L3 invent not claimed · auto-accept not claimed"
);

export const invitationsInboxLede = (): string => (
  "Pending trust invites live here. Check the fingerprint before you accept."
);
