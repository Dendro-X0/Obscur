import type {
  UpsertVaultMediaIndexRefParams,
  VaultMediaIndexPorts,
  VaultMediaIndexRow,
} from "./vault-media-index-ports";

/**
 * R23 / R49 — lab vault media index (in-memory refs).
 * ≠ production DHT · ≠ plaintext media bytes.
 */
export const createLabVaultMediaIndexPorts = (): VaultMediaIndexPorts => {
  const rows = new Map<string, VaultMediaIndexRow>();

  return {
    listIndex: async () => (
      Array.from(rows.values()).sort((a, b) => b.savedAtUnixMs - a.savedAtUnixMs)
    ),
    upsertRef: async (params: UpsertVaultMediaIndexRefParams) => {
      const remoteUrl = params.remoteUrl.trim();
      if (!remoteUrl) {
        throw new Error("remoteUrl required");
      }
      if (remoteUrl.startsWith("data:") || remoteUrl.startsWith("blob:")) {
        throw new Error("data:/blob: refs refused");
      }
      const row: VaultMediaIndexRow = {
        remoteUrl,
        fileName: params.fileName.trim() || remoteUrl,
        contentType: params.contentType.trim() || "application/octet-stream",
        sizeBytes: params.sizeBytes,
        savedAtUnixMs: Date.now(),
        relativePath: params.relativePath.trim(),
      };
      rows.set(remoteUrl, row);
      return row;
    },
    deleteRef: async (remoteUrl: string) => {
      const key = remoteUrl.trim();
      if (!key) {
        throw new Error("remoteUrl required");
      }
      if (!rows.delete(key)) {
        throw new Error("Vault ref not found");
      }
    },
  };
};
