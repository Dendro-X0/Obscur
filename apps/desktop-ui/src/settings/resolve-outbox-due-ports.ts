import {
  resolveDesktopUiAdapterSource,
  type DesktopUiAdapterSource,
} from "../runtime/desktop-ui-adapter-selection";
import type { OutboxDuePorts } from "./outbox-due-ports";

export type ResolveOutboxDuePortsParams = Readonly<{
  isNativeRuntime: boolean;
  forceLabStubs?: boolean;
  labPorts: OutboxDuePorts;
  nativePorts: OutboxDuePorts;
}>;

export type ResolvedOutboxDuePorts = Readonly<{
  ports: OutboxDuePorts;
  source: DesktopUiAdapterSource;
}>;

export const resolveDesktopUiOutboxDuePorts = (
  params: ResolveOutboxDuePortsParams,
): ResolvedOutboxDuePorts => {
  const source = resolveDesktopUiAdapterSource({
    isNativeRuntime: params.isNativeRuntime,
    forceLabStubs: params.forceLabStubs,
  });
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
