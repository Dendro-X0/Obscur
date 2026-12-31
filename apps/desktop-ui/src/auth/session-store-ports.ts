/**
 * K70 — remaster session store ports (shell status · init · clear · force restore).
 * Shell commands only · ≠ Soft L3 invent · ≠ Continuity invent · ≠ dual_login invent · ≠ Tor Verified.
 */

export type SessionStoreStatus = Readonly<{
  isActive: boolean;
  npub: string | null;
  isNative: boolean;
}>;

export type SessionStoreInitResult = Readonly<{
  success: boolean;
  npub: string | null;
  message: string | null;
}>;

export type SessionStorePorts = Readonly<{
  getStatus: () => Promise<SessionStoreStatus>;
  /** Init from nsec/hex; persists keychain when native. */
  init: (nsec: string) => Promise<SessionStoreInitResult>;
  clear: () => Promise<void>;
  forceRestore: (expectedPubkeyHex?: string) => Promise<SessionStoreStatus>;
  /**
   * Remaster unlock — bind K40 kernel lease after passphrase proves pubkey.
   * Unblocks engine send (≠ Soft L3 invent · ≠ Tor Verified).
   */
  bindLease: (publicKeyHex: string, profileId?: string) => Promise<SessionStoreStatus>;
}>;
