import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { RelayCheckpointsPorts } from "./relay-checkpoints-ports";

export type ResolveRelayCheckpointsPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: RelayCheckpointsPorts;
  nativePorts: RelayCheckpointsPorts;
}>;

export type ResolvedRelayCheckpointsPorts = Readonly<{
  ports: RelayCheckpointsPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiRelayCheckpointsPorts = (
  params: ResolveRelayCheckpointsPortsParams,
): ResolvedRelayCheckpointsPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
