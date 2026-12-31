/**
 * C1 / BATCH C — Continuity peer-grant + pairing product honesty lines.
 * ≠ Continuity Pass invent · ≠ live delta · ≠ Soft L3 invent · ≠ M4b L4.
 */

export type ContinuityPeerPairingHonestyInput = Readonly<{
  peerGrantCount: number;
  activePairingSessionId: string | null;
}>;

export const describeContinuityPairingHonesty = (
  input: ContinuityPeerPairingHonestyInput,
): string => {
  const session = input.activePairingSessionId
    ? `active session ${input.activePairingSessionId.slice(0, 8)}`
    : "no active pair session";
  return (
    `Pairing · ${session} · hashes only · lab controls on demo face hidden · `
    + "≠ live sync · ≠ Continuity Pass"
  );
};

export const describeContinuityPeerGrantHonesty = (
  input: ContinuityPeerPairingHonestyInput,
): string => (
  `Peer grants · ${input.peerGrantCount} local · opaque residue only · `
  + "lab controls on demo face hidden · ≠ Soft L3 invent · ≠ Continuity Pass"
);

export const describeContinuityPeerPairingHonesty = (
  input: ContinuityPeerPairingHonestyInput,
): Readonly<{
  pairing: string;
  peerGrant: string;
}> => ({
  pairing: describeContinuityPairingHonesty(input),
  peerGrant: describeContinuityPeerGrantHonesty(input),
});
