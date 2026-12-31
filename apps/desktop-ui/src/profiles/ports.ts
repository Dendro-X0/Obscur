/**
 * R43 — remaster profiles list ports (read-only honesty).
 * ≠ multi-profile Pass · ≠ PWA ProfileRegistryService dump.
 */

export type RemasterProfileRow = Readonly<{
  profileId: string;
  label: string;
}>;

export type ProfilesListPorts = Readonly<{
  listProfiles: () => Promise<ReadonlyArray<RemasterProfileRow>>;
}>;
