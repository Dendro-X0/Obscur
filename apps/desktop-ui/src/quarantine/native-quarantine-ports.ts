/**
 * G4a / K66 — native QuarantinePorts via QuarantineStorePorts (AppData).
 * ≠ AV · Soft L3 paused · no system auto-open · remaster-owned (no PWA feature imports).
 */

import type { AppDataFsPort } from "./appdata-fs";
import { requiresInboundMediaExportConfirm } from "./inbound-media-export";
import {
  createInboundMediaPreviewObjectUrl,
  shouldAllowInboundMediaPreview,
} from "./inbound-media-preview";
import {
  planInboundMediaWrite,
  relativePathBelongsToProfileQuarantine,
} from "./inbound-media-quarantine";
import { createNativeQuarantineStorePorts } from "./native-quarantine-store-ports";
import type { QuarantineStorePorts } from "./quarantine-store-ports";
import type {
  QuarantineAttachResult,
  QuarantineDiscardResult,
  QuarantineExportResult,
  QuarantineItem,
  QuarantinePorts,
  QuarantinePreviewResult,
} from "./ports";

export type CreateNativeQuarantinePortsParams = Readonly<{
  profileId: string;
  fs?: AppDataFsPort;
  /** K66 — optional injected QuarantineStore (tests / composition). */
  quarantineStore?: QuarantineStorePorts;
}>;

const toArrayBuffer = (bytes: Uint8Array): ArrayBuffer => {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
};

const bytesToHexSha256 = async (bytes: Uint8Array): Promise<string> => {
  const digest = await crypto.subtle.digest("SHA-256", toArrayBuffer(bytes));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
};

export const createNativeQuarantinePorts = (
  params: CreateNativeQuarantinePortsParams,
): QuarantinePorts => {
  const profileId = params.profileId.trim() || "default";
  const store = params.quarantineStore ?? createNativeQuarantineStorePorts({
    profileId,
    fs: params.fs,
  });

  const listPending = async (): Promise<ReadonlyArray<QuarantineItem>> => {
    const items = await store.listItems();
    return items
      .filter((item) => item.profileId === profileId)
      .sort((a, b) => b.attachedAtUnixMs - a.attachedAtUnixMs);
  };

  const attachBytes = async (attach: Readonly<{
    fileName: string;
    mimeType: string;
    bytes: Uint8Array;
  }>): Promise<QuarantineAttachResult> => {
    if (!store.isSupported()) {
      return { ok: false, reason: "native_fs_unavailable" };
    }
    const fileName = attach.fileName.trim() || "attachment.bin";
    const mimeType = attach.mimeType.trim() || "application/octet-stream";
    const bytes = attach.bytes;
    const sha256 = await bytesToHexSha256(bytes);
    const plan = planInboundMediaWrite({
      profileId,
      sha256,
      fileName,
      mimeType,
      byteLength: bytes.byteLength,
    });
    if (!plan.quarantineRelativePath) {
      return { ok: false, reason: "invalid_quarantine_path" };
    }
    if (!relativePathBelongsToProfileQuarantine(plan.quarantineRelativePath, profileId)) {
      return { ok: false, reason: "path_not_in_profile_quarantine" };
    }
    if (!(await store.ensureQuarantineDir())) {
      return { ok: false, reason: "ensure_directory_failed" };
    }
    if (!(await store.writeContent(plan.quarantineRelativePath, bytes))) {
      return { ok: false, reason: "write_failed" };
    }
    const item: QuarantineItem = {
      id: sha256,
      profileId,
      fileName,
      mimeType,
      byteLength: bytes.byteLength,
      contentAvailabilityState: plan.contentAvailabilityState,
      quarantineRelativePath: plan.quarantineRelativePath,
      allowPreview: plan.allowPreview,
      allowSystemOpen: false,
      attachedAtUnixMs: Date.now(),
    };
    const existing = await store.listItems();
    const next = [item, ...existing.filter((row) => row.id !== item.id)];
    if (!(await store.writeItems(next))) {
      return { ok: false, reason: "index_write_failed" };
    }
    return { ok: true, item };
  };

  const findItem = async (itemId: string): Promise<QuarantineItem | null> => {
    const id = itemId.trim().toLowerCase();
    const items = await store.listItems();
    return items.find((row) => row.id === id || row.id === itemId) ?? null;
  };

  const createPreviewObjectUrl = async (
    itemId: string,
  ): Promise<QuarantinePreviewResult> => {
    const item = await findItem(itemId);
    if (!item) {
      return { ok: false, reason: "not_found" };
    }
    if (item.profileId !== profileId) {
      return { ok: false, reason: "cross_profile" };
    }
    if (!relativePathBelongsToProfileQuarantine(item.quarantineRelativePath, profileId)) {
      return { ok: false, reason: "cross_profile" };
    }
    if (!shouldAllowInboundMediaPreview({
      contentAvailabilityState: item.contentAvailabilityState,
      mimeType: item.mimeType,
      fileName: item.fileName,
      byteLength: item.byteLength,
    })) {
      return { ok: false, reason: "preview_denied" };
    }
    const bytes = await store.readContent(item.quarantineRelativePath);
    if (!bytes) {
      return { ok: false, reason: "not_found" };
    }
    const blob = new Blob([toArrayBuffer(bytes)], { type: item.mimeType });
    const objectUrl = createInboundMediaPreviewObjectUrl(blob, {
      contentAvailabilityState: item.contentAvailabilityState,
      mimeType: item.mimeType,
      fileName: item.fileName,
    });
    if (!objectUrl) {
      return { ok: false, reason: "preview_denied" };
    }
    return { ok: true, objectUrl };
  };

  const revokePreviewObjectUrl = (objectUrl: string): void => {
    if (objectUrl.startsWith("blob:")) {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const exportItem = async (exportParams: Readonly<{
    itemId: string;
    userConsentConfirmed: boolean;
  }>): Promise<QuarantineExportResult> => {
    const item = await findItem(exportParams.itemId);
    if (!item) {
      return { status: "failed", reason: "not_found" };
    }
    if (item.profileId !== profileId) {
      return { status: "failed", reason: "cross_profile" };
    }
    if (!relativePathBelongsToProfileQuarantine(item.quarantineRelativePath, profileId)) {
      return { status: "failed", reason: "cross_profile" };
    }
    const needsConfirm = requiresInboundMediaExportConfirm({
      contentAvailabilityState: item.contentAvailabilityState,
      mimeType: item.mimeType,
      fileName: item.fileName,
      byteLength: item.byteLength,
    });
    if (needsConfirm && !exportParams.userConsentConfirmed) {
      return { status: "consent_required" };
    }
    if (!exportParams.userConsentConfirmed) {
      return { status: "consent_required" };
    }
    const bytes = await store.readContent(item.quarantineRelativePath);
    if (!bytes) {
      return { status: "failed", reason: "not_found" };
    }
    const savePath = await store.pickSavePath(item.fileName);
    if (!savePath) {
      return { status: "cancelled" };
    }
    if (!(await store.writeBytesAbsolute(savePath, bytes))) {
      return { status: "failed", reason: "save_failed" };
    }
    return { status: "saved" };
  };

  const discardItem = async (itemId: string): Promise<QuarantineDiscardResult> => {
    const item = await findItem(itemId);
    if (!item) {
      return { ok: false, reason: "not_found" };
    }
    if (item.profileId !== profileId) {
      return { ok: false, reason: "cross_profile" };
    }
    if (!relativePathBelongsToProfileQuarantine(item.quarantineRelativePath, profileId)) {
      return { ok: false, reason: "cross_profile" };
    }
    if (!(await store.removeContent(item.quarantineRelativePath))) {
      return { ok: false, reason: "delete_failed" };
    }
    const next = (await store.listItems()).filter((row) => row.id !== item.id);
    if (!(await store.writeItems(next))) {
      return { ok: false, reason: "delete_failed" };
    }
    return { ok: true };
  };

  const hasItem = async (itemId: string): Promise<boolean> => (
    (await findItem(itemId)) != null
  );

  const readBytesById = async (itemId: string): Promise<Uint8Array | null> => {
    const item = await findItem(itemId);
    if (!item || item.profileId !== profileId) {
      return null;
    }
    if (!relativePathBelongsToProfileQuarantine(item.quarantineRelativePath, profileId)) {
      return null;
    }
    return store.readContent(item.quarantineRelativePath);
  };

  return {
    profileId,
    listPending,
    attachBytes,
    createPreviewObjectUrl,
    revokePreviewObjectUrl,
    exportItem,
    discardItem,
    hasItem,
    readBytesById,
  };
};
