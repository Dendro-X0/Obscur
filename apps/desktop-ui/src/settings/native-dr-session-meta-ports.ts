import type { HostEnginePort } from "@obscur/engine-contracts";
import { createDrSessionMetaPortsFromDrStore } from "./dr-session-meta-from-dr-store";
import { createNativeDrStorePorts } from "./native-dr-store-ports";
import type { DrStorePorts } from "./dr-store-ports";
import type { DrSessionMetaPorts } from "./dr-session-meta-ports";

/**
 * R29 / K63 — native DR session meta via DrStorePorts (K19 catalog).
 * Soft L3 Fixed / Olm invent not claimed · never returns session_blob.
 */

export const createNativeDrSessionMetaPorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  /** K63 — optional injected DrStore (tests / composition). */
  drStore?: Pick<DrStorePorts, "listMeta">;
}>): DrSessionMetaPorts => {
  const drStore = params.drStore ?? createNativeDrStorePorts({
    host: params.host,
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  });
  return createDrSessionMetaPortsFromDrStore(drStore);
};
