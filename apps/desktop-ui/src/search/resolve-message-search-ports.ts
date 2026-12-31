import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { MessageSearchPorts } from "./message-search-ports";

export type ResolveMessageSearchPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: MessageSearchPorts;
  nativePorts: MessageSearchPorts;
}>;

export type ResolvedMessageSearchPorts = Readonly<{
  ports: MessageSearchPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiMessageSearchPorts = (
  params: ResolveMessageSearchPortsParams,
): ResolvedMessageSearchPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
