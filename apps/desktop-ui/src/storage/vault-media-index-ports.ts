/**
 * R23 / R49 — remaster vault media index (list + mutate refs).
 * Soft L3 / productionDhtPass not claimed · refs only · ≠ plaintext media bytes.
 */

export type VaultMediaIndexRow = Readonly<{
  remoteUrl: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  savedAtUnixMs: number;
  /** Quarantine-relative path when indexed from sandbox · empty for foreign refs. */
  relativePath?: string;
}>;

export type UpsertVaultMediaIndexRefParams = Readonly<{
  /** Stable ref key — prefer `cas:{sha256}` from quarantine id. */
  remoteUrl: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  relativePath: string;
  /** When true, marks explicit user save from Files door. */
  explicitChatSave?: boolean;
}>;

export type VaultMediaIndexPorts = Readonly<{
  /** Vault refs from persistence.listVaultMediaIndex (K12). */
  listIndex: () => Promise<ReadonlyArray<VaultMediaIndexRow>>;
  /**
   * R49 — upsert a content-addressed / path ref (no bytes).
   * ≠ invent production DHT · ≠ AV invent.
   */
  upsertRef: (params: UpsertVaultMediaIndexRefParams) => Promise<VaultMediaIndexRow>;
  /**
   * R49 — delete a vault index row by remoteUrl key.
   */
  deleteRef: (remoteUrl: string) => Promise<void>;
}>;

/** Build remaster CAS remote_url from quarantine content-hash id. */
export const buildCasVaultRemoteUrl = (contentHashId: string): string => {
  const id = contentHashId.trim().toLowerCase();
  return id ? `cas:${id}` : "";
};
