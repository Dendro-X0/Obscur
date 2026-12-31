/**
 * R22 — remaster kernel relay checkpoints (read-only).
 * Soft L3 / live mesh / Tor Verified not claimed.
 */

export type RelayCheckpointRow = Readonly<{
  relayUrl: string;
  lastEventAt: number;
}>;

export type RelayCheckpointsPorts = Readonly<{
  /** Read-only checkpoints from transport.listRelayCheckpoints (K11). */
  listCheckpoints: () => Promise<ReadonlyArray<RelayCheckpointRow>>;
}>;
