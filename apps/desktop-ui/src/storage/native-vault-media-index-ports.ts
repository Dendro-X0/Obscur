import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  createNativePersistenceStorePorts,
  type PersistenceStorePorts,
} from "../persistence";
import type {
  UpsertVaultMediaIndexRefParams,
  VaultMediaIndexPorts,
  VaultMediaIndexRow,
} from "./vault-media-index-ports";

/**
 * R23 / R49 / K64 — native vault media index via PersistenceStorePorts (K12).
 * Soft L3 Fixed / productionDhtPass not claimed · refs only.
 */

export const createNativeVaultMediaIndexPorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  /** K64 — optional injected PersistenceStore (tests / composition). */
  persistenceStore?: Pick<
    PersistenceStorePorts,
    "listVaultMediaIndex" | "upsertVaultMediaIndex" | "deleteVaultMediaIndex"
  >;
}>): VaultMediaIndexPorts => {
  const profileId = params.profileId.trim() || "default";
  const store = params.persistenceStore ?? createNativePersistenceStorePorts({
    host: params.host,
    profileId,
    windowLabel: params.windowLabel,
  });

  return {
    listIndex: async () => {
      const rows = await store.listVaultMediaIndex();
      return rows.map((row): VaultMediaIndexRow => ({
        remoteUrl: row.remoteUrl,
        fileName: row.fileName,
        contentType: row.contentType,
        sizeBytes: row.sizeBytes,
        savedAtUnixMs: row.savedAtUnixMs,
        relativePath: row.relativePath,
      }));
    },
    upsertRef: async (upsert: UpsertVaultMediaIndexRefParams) => {
      const row = await store.upsertVaultMediaIndex({
        remoteUrl: upsert.remoteUrl,
        fileName: upsert.fileName,
        contentType: upsert.contentType,
        sizeBytes: upsert.sizeBytes,
        relativePath: upsert.relativePath,
        explicitChatSave: upsert.explicitChatSave,
      });
      return {
        remoteUrl: row.remoteUrl,
        fileName: row.fileName,
        contentType: row.contentType,
        sizeBytes: row.sizeBytes,
        savedAtUnixMs: row.savedAtUnixMs,
        relativePath: row.relativePath,
      };
    },
    deleteRef: async (remoteUrl: string) => {
      await store.deleteVaultMediaIndex(remoteUrl);
    },
  };
};
