/**
 * PD1 — prefer native ProfilesStorePorts when Tauri host present.
 * Lab residue when forceLabStubs or host absent · ≠ multi-profile Pass.
 */

import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { ProfilesStorePorts } from "./profiles-store-ports";

export type ProfilesStorePortSource = DesktopUiAdapterSource;

export type ResolveProfilesStorePortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: ProfilesStorePorts;
  nativePorts: ProfilesStorePorts;
}>;

export type ResolvedProfilesStorePorts = Readonly<{
  ports: ProfilesStorePorts;
  source: ProfilesStorePortSource;
}>;

export const resolveDesktopUiProfilesStorePorts = (
  params: ResolveProfilesStorePortsParams,
): ResolvedProfilesStorePorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
