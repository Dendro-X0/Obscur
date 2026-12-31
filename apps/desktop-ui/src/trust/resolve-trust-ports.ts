import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { TrustPorts } from "./ports";

export type ResolveTrustPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: TrustPorts;
  nativePorts: TrustPorts;
}>;

export type ResolvedTrustPorts = Readonly<{
  ports: TrustPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiTrustPorts = (
  params: ResolveTrustPortsParams,
): ResolvedTrustPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
