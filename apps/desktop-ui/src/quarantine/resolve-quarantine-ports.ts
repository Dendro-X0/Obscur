/**
 * G4a — prefer native quarantine persist when Tauri host present.
 * Lab in-memory when forceLabStubs or host absent · ≠ G4c L3 Pass.
 */

import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { QuarantinePorts } from "./ports";

export type QuarantinePortSource = DesktopUiAdapterSource;

export type ResolveQuarantinePortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: QuarantinePorts;
  nativePorts: QuarantinePorts;
}>;

export type ResolvedQuarantinePorts = Readonly<{
  ports: QuarantinePorts;
  source: QuarantinePortSource;
}>;

export const resolveDesktopUiQuarantinePorts = (
  params: ResolveQuarantinePortsParams,
): ResolvedQuarantinePorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
