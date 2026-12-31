/**
 * K68/K69 — remaster profiles store ports (shell list · isolation · bind · CRUD).
 * Shell commands only · ≠ multi-profile Pass · ≠ TitleBar switcher · ≠ Soft L3 invent · ≠ Tor Verified.
 * Covers SHELL_PROFILE_COMMANDS catalog for U1 composition.
 */

export type ProfilesStoreProfileRow = Readonly<{
  profileId: string;
  label: string;
  createdAtUnixMs?: number;
  lastUsedAtUnixMs?: number;
}>;

export type ProfilesStoreLaunchMode = "existing" | "new_window";

export type ProfilesStoreWindowBinding = Readonly<{
  windowLabel: string;
  profileId: string;
  profileLabel: string;
  launchMode: ProfilesStoreLaunchMode;
}>;

export type ProfilesStoreIsolationSnapshot = Readonly<{
  currentWindow: ProfilesStoreWindowBinding;
  profiles: ReadonlyArray<ProfilesStoreProfileRow>;
  windowBindings: ReadonlyArray<ProfilesStoreWindowBinding>;
}>;

export type ProfilesStorePorts = Readonly<{
  listProfiles: () => Promise<ReadonlyArray<ProfilesStoreProfileRow>>;
  getIsolationSnapshot: () => Promise<ProfilesStoreIsolationSnapshot>;
  bindWindowProfile: (profileId: string) => Promise<ProfilesStoreIsolationSnapshot>;
  /** K69 — shell create; returns updated isolation snapshot. */
  createProfile: (label: string) => Promise<ProfilesStoreIsolationSnapshot>;
  renameProfile: (
    profileId: string,
    label: string,
  ) => Promise<ProfilesStoreIsolationSnapshot>;
  removeProfile: (profileId: string) => Promise<ProfilesStoreIsolationSnapshot>;
  openProfileWindow: (profileId: string) => Promise<void>;
}>;
