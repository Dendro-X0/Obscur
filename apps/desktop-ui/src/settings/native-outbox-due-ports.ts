/**
 * R28 / R30 / K59 — native outbox due via DmStorePorts (subtract parallel host invoke).
 * Soft L3 Fixed / delivered invent not claimed.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import { createNativeDmStorePorts } from "../messaging/native-dm-store-ports";
import { createOutboxDuePortsFromDmStore } from "../messaging/outbox-due-from-dm-store";
import type { OutboxDuePorts } from "./outbox-due-ports";

export const createNativeOutboxDuePorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
}>): OutboxDuePorts => {
  const dmStore = createNativeDmStorePorts({
    host: params.host,
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  });
  return createOutboxDuePortsFromDmStore(dmStore);
};
