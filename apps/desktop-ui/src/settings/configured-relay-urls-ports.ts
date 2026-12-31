/**
 * R21 — remaster kernel configured relay URLs (read-only).
 * Soft L3 / live mesh / Tor Verified not claimed.
 */

export type ConfiguredRelayUrlsPorts = Readonly<{
  /** Read-only URLs from transport.listConfiguredRelayUrls (groups + checkpoints). */
  listConfigured: () => Promise<ReadonlyArray<string>>;
}>;
