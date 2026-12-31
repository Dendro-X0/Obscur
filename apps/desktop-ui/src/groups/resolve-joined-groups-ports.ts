import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { JoinedGroupsPorts } from "./ports";

export type ResolveJoinedGroupsPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: JoinedGroupsPorts;
  nativePorts: JoinedGroupsPorts;
}>;

export type ResolvedJoinedGroupsPorts = Readonly<{
  ports: JoinedGroupsPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiJoinedGroupsPorts = (
  params: ResolveJoinedGroupsPortsParams,
): ResolvedJoinedGroupsPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
