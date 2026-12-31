import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { VaultMediaIndexPorts } from "./vault-media-index-ports";

export type ResolveVaultMediaIndexPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: VaultMediaIndexPorts;
  nativePorts: VaultMediaIndexPorts;
}>;

export type ResolvedVaultMediaIndexPorts = Readonly<{
  ports: VaultMediaIndexPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiVaultMediaIndexPorts = (
  params: ResolveVaultMediaIndexPortsParams,
): ResolvedVaultMediaIndexPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
