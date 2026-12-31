import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { ProfileWipePorts } from "./profile-wipe-ports";

export type ResolveProfileWipePortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: ProfileWipePorts;
  nativePorts: ProfileWipePorts;
}>;

export type ResolvedProfileWipePorts = Readonly<{
  ports: ProfileWipePorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiProfileWipePorts = (
  params: ResolveProfileWipePortsParams,
): ResolvedProfileWipePorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
