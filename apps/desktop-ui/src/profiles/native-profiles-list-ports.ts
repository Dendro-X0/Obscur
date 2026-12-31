/**
 * K68 — native ProfilesListPorts via ProfilesStorePorts.
 * Read-only honesty list · ≠ multi-profile Pass · ≠ TitleBar switcher.
 */

import { createNativeProfilesStorePorts } from "./native-profiles-store-ports";
import type { ProfilesListPorts, RemasterProfileRow } from "./ports";
import type { ProfilesStorePorts } from "./profiles-store-ports";

export type CreateNativeProfilesListPortsParams = Readonly<{
  /** Optional injected ProfilesStore (tests / composition). */
  profilesStore?: Pick<ProfilesStorePorts, "listProfiles">;
}>;

export const createNativeProfilesListPorts = (
  params: CreateNativeProfilesListPortsParams = {},
): ProfilesListPorts => {
  const store = params.profilesStore ?? createNativeProfilesStorePorts();

  return {
    listProfiles: async (): Promise<ReadonlyArray<RemasterProfileRow>> => {
      const rows = await store.listProfiles();
      return rows.map((row) => ({
        profileId: row.profileId,
        label: row.label,
      }));
    },
  };
};
