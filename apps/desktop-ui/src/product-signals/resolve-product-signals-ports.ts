import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { ProductSignalsPorts } from "./ports";

export type ResolveProductSignalsPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: ProductSignalsPorts;
  nativePorts: ProductSignalsPorts;
}>;

export type ResolvedProductSignalsPorts = Readonly<{
  ports: ProductSignalsPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiProductSignalsPorts = (
  params: ResolveProductSignalsPortsParams,
): ResolvedProductSignalsPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
