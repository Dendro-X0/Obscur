/**
 * M1d / R47 — QuarantinePorts (attach → store → preview → export · discard).
 * Soft L3 Fixed / AV product not claimed · allowSystemOpen always false.
 */

export type QuarantineItem = Readonly<{
  id: string;
  profileId: string;
  fileName: string;
  mimeType: string;
  byteLength: number;
  contentAvailabilityState: "available" | "quarantined";
  quarantineRelativePath: string;
  allowPreview: boolean;
  allowSystemOpen: false;
  attachedAtUnixMs: number;
}>;

export type QuarantineAttachResult =
  | Readonly<{ ok: true; item: QuarantineItem }>
  | Readonly<{ ok: false; reason: string }>;

export type QuarantinePreviewResult =
  | Readonly<{ ok: true; objectUrl: string }>
  | Readonly<{
      ok: false;
      reason: "preview_denied" | "not_found" | "cross_profile";
    }>;

export type QuarantineExportResult =
  | Readonly<{ status: "saved" }>
  | Readonly<{ status: "consent_required" }>
  | Readonly<{ status: "cancelled" }>
  | Readonly<{ status: "failed"; reason: string }>;

/** R47 — discard local quarantine object (index + bytes). ≠ AV invent. */
export type QuarantineDiscardResult =
  | Readonly<{ ok: true }>
  | Readonly<{
      ok: false;
      reason: "not_found" | "cross_profile" | "delete_failed";
    }>;

export type QuarantinePorts = Readonly<{
  profileId: string;
  listPending: () => Promise<ReadonlyArray<QuarantineItem>>;
  attachBytes: (params: Readonly<{
    fileName: string;
    mimeType: string;
    bytes: Uint8Array;
  }>) => Promise<QuarantineAttachResult>;
  createPreviewObjectUrl: (itemId: string) => Promise<QuarantinePreviewResult>;
  revokePreviewObjectUrl: (objectUrl: string) => void;
  exportItem: (params: Readonly<{
    itemId: string;
    userConsentConfirmed: boolean;
  }>) => Promise<QuarantineExportResult>;
  /** R47 — remove pending item from this profile's quarantine store. */
  discardItem: (itemId: string) => Promise<QuarantineDiscardResult>;
  /** G4 peer CAS — true when this profile already holds the content-hash object. */
  hasItem: (itemId: string) => Promise<boolean>;
  /** G4 peer CAS — offer local bytes by content hash (sha256 id). */
  readBytesById: (itemId: string) => Promise<Uint8Array | null>;
}>;
