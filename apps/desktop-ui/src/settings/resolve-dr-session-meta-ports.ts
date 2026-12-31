import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { DrSessionMetaPorts } from "./dr-session-meta-ports";

export type ResolveDrSessionMetaPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: DrSessionMetaPorts;
  nativePorts: DrSessionMetaPorts;
}>;

export type ResolvedDrSessionMetaPorts = Readonly<{
  ports: DrSessionMetaPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiDrSessionMetaPorts = (
  params: ResolveDrSessionMetaPortsParams,
): ResolvedDrSessionMetaPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
