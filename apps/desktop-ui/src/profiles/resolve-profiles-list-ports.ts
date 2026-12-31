/**
 * K68 — prefer native ProfilesListPorts when Tauri host present.
 * Lab residue when forceLabStubs or host absent · ≠ multi-profile Pass.
 */

import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { ProfilesListPorts } from "./ports";

export type ProfilesListPortSource = DesktopUiAdapterSource;

export type ResolveProfilesListPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: ProfilesListPorts;
  nativePorts: ProfilesListPorts;
}>;

export type ResolvedProfilesListPorts = Readonly<{
  ports: ProfilesListPorts;
  source: ProfilesListPortSource;
}>;

export const resolveDesktopUiProfilesListPorts = (
  params: ResolveProfilesListPortsParams,
): ResolvedProfilesListPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
