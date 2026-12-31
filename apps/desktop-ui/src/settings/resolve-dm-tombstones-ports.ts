import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { DmTombstonesPorts } from "./dm-tombstones-ports";

export type ResolveDmTombstonesPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: DmTombstonesPorts;
  nativePorts: DmTombstonesPorts;
}>;

export type ResolvedDmTombstonesPorts = Readonly<{
  ports: DmTombstonesPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiDmTombstonesPorts = (
  params: ResolveDmTombstonesPortsParams,
): ResolvedDmTombstonesPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
