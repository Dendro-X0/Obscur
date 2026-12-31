/**
 * R12 / PD1 — remaster TitleBar profile chrome.
 * Locked shell may publish Profiles-only chrome (Chrome-style picker before unlock).
 * Densify toward donor desktop title-bar profile face · ≠ invent multi-profile Pass · ≠ PWA dump.
 */

import type { ProfilesStorePorts } from "../profiles/profiles-store-ports";

export type RemasterTitleBarChrome = Readonly<{
  profileId: string;
  displayName: string;
  onLock: () => void;
  /** PD1 — optional hard-profiles store for TitleBar open-window menu. */
  profilesStorePorts?: ProfilesStorePorts;
  /** PD1 — open Settings Identity manage panel. */
  onOpenProfilesManage?: () => void;
  /**
   * When true, title bar shows Profiles but hides Lock
   * (auth gate / unlock face — switch profile before signing in).
   */
  shellLocked?: boolean;
  /** Device-local Settings avatar · ≠ invent remote avatar Pass. */
  avatarUrl?: string;
  /** Unlocked identity pubkey for capsule subtitle (Obscur / preview). */
  publicKeyHex?: string;
  /** Product wordmark in capsule subtitle (default Obscur). */
  appTitle?: string;
}>;
