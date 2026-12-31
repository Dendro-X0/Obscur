/**
 * R27 / K60 — native DM tombstones via DmStorePorts (subtract parallel host invoke).
 * Soft L3 Fixed / Continuity invent not claimed.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import { createDmTombstonesPortsFromDmStore } from "../messaging/dm-tombstones-from-dm-store";
import { createNativeDmStorePorts } from "../messaging/native-dm-store-ports";
import type { DmTombstonesPorts } from "./dm-tombstones-ports";

export const createNativeDmTombstonesPorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
}>): DmTombstonesPorts => {
  const dmStore = createNativeDmStorePorts({
    host: params.host,
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  });
  return createDmTombstonesPortsFromDmStore(dmStore);
};
