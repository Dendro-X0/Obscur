import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { ConfiguredRelayUrlsPorts } from "./configured-relay-urls-ports";

export type ResolveConfiguredRelayUrlsPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: ConfiguredRelayUrlsPorts;
  nativePorts: ConfiguredRelayUrlsPorts;
}>;

export type ResolvedConfiguredRelayUrlsPorts = Readonly<{
  ports: ConfiguredRelayUrlsPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiConfiguredRelayUrlsPorts = (
  params: ResolveConfiguredRelayUrlsPortsParams,
): ResolvedConfiguredRelayUrlsPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
