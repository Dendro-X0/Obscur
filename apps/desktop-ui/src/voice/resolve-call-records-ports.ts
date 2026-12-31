import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { CallRecordsPorts } from "./call-records-ports";

export type ResolveCallRecordsPortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: CallRecordsPorts;
  nativePorts: CallRecordsPorts;
}>;

export type ResolvedCallRecordsPorts = Readonly<{
  ports: CallRecordsPorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiCallRecordsPorts = (
  params: ResolveCallRecordsPortsParams,
): ResolvedCallRecordsPorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
