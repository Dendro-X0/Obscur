import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  createNativePersistenceStorePorts,
  type PersistenceStorePorts,
} from "../persistence";
import type { ProfileWipePorts, ProfileWipeReport } from "./profile-wipe-ports";

/**
 * R26 / K64 — native profile wipe via PersistenceStorePorts (K15).
 * Soft L3 Fixed / Continuity invent not claimed.
 */

export const createNativeProfileWipePorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  /** K64 — optional injected PersistenceStore (tests / composition). */
  persistenceStore?: Pick<PersistenceStorePorts, "wipeProfileLocalData">;
}>): ProfileWipePorts => {
  const store = params.persistenceStore ?? createNativePersistenceStorePorts({
    host: params.host,
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  });

  return {
    wipeLocalData: async (opts) => {
      const report = await store.wipeProfileLocalData(opts);
      return {
        profileId: report.profileId,
        rowsDeleted: report.rowsDeleted,
        profileRowDeleted: report.profileRowDeleted,
      } satisfies ProfileWipeReport;
    },
  };
};
