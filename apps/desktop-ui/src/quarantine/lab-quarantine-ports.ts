/**
 * M1d / G4b — lab QuarantinePorts (in-memory bytes + browser save-as export).
 * Native AppData = G4a · Soft L3 / AV not claimed · no shell open.
 */

import {
  browserSaveAsDownload,
  type BrowserSaveAsFn,
} from "./browser-save-as";
import { requiresInboundMediaExportConfirm } from "./inbound-media-export";
import {
  createInboundMediaPreviewObjectUrl,
  shouldAllowInboundMediaPreview,
} from "./inbound-media-preview";
import { planInboundMediaWrite } from "./inbound-media-quarantine";
import type {
  QuarantineAttachResult,
  QuarantineDiscardResult,
  QuarantineExportResult,
  QuarantineItem,
  QuarantinePorts,
  QuarantinePreviewResult,
} from "./ports";

export type CreateLabQuarantinePortsParams = Readonly<{
  profileId: string;
  /** G4b — injectable save-as (tests); default browser download. */
  saveAs?: BrowserSaveAsFn;
}>;

type LabEntry = Readonly<{
  item: QuarantineItem;
  bytes: Uint8Array;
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

export const createLabQuarantinePorts = (
  params: CreateLabQuarantinePortsParams,
): QuarantinePorts => {
  const profileId = params.profileId.trim() || "default";
  const saveAs = params.saveAs ?? browserSaveAsDownload;
  const store = new Map<string, LabEntry>();

  const listPending = async (): Promise<ReadonlyArray<QuarantineItem>> => (
    Array.from(store.values())
      .map((entry) => entry.item)
      .sort((a, b) => b.attachedAtUnixMs - a.attachedAtUnixMs)
  );

  const attachBytes = async (attach: Readonly<{
    fileName: string;
    mimeType: string;
    bytes: Uint8Array;
  }>): Promise<QuarantineAttachResult> => {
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
    store.set(sha256, { item, bytes: new Uint8Array(bytes) });
    return { ok: true, item };
  };

  const createPreviewObjectUrl = async (
    itemId: string,
  ): Promise<QuarantinePreviewResult> => {
    const entry = store.get(itemId.trim().toLowerCase()) ?? store.get(itemId);
    if (!entry) {
      return { ok: false, reason: "not_found" };
    }
    if (entry.item.profileId !== profileId) {
      return { ok: false, reason: "cross_profile" };
    }
    if (!shouldAllowInboundMediaPreview({
      contentAvailabilityState: entry.item.contentAvailabilityState,
      mimeType: entry.item.mimeType,
      fileName: entry.item.fileName,
      byteLength: entry.item.byteLength,
    })) {
      return { ok: false, reason: "preview_denied" };
    }
    const blob = new Blob([toArrayBuffer(entry.bytes)], { type: entry.item.mimeType });
    const objectUrl = createInboundMediaPreviewObjectUrl(blob, {
      contentAvailabilityState: entry.item.contentAvailabilityState,
      mimeType: entry.item.mimeType,
      fileName: entry.item.fileName,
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
    const entry = store.get(exportParams.itemId.trim().toLowerCase())
      ?? store.get(exportParams.itemId);
    if (!entry) {
      return { status: "failed", reason: "not_found" };
    }
    if (entry.item.profileId !== profileId) {
      return { status: "failed", reason: "cross_profile" };
    }
    const needsConfirm = requiresInboundMediaExportConfirm({
      contentAvailabilityState: entry.item.contentAvailabilityState,
      mimeType: entry.item.mimeType,
      fileName: entry.item.fileName,
      byteLength: entry.item.byteLength,
    });
    if (needsConfirm && !exportParams.userConsentConfirmed) {
      return { status: "consent_required" };
    }
    if (!exportParams.userConsentConfirmed) {
      return { status: "consent_required" };
    }
    // G4b: consent → browser download / injected save-as. Never OS shell-open.
    const ok = saveAs({
      fileName: entry.item.fileName,
      mimeType: entry.item.mimeType,
      bytes: entry.bytes,
    });
    if (!ok) {
      return { status: "failed", reason: "save_as_unavailable" };
    }
    return { status: "saved" };
  };

  const discardItem = async (itemId: string): Promise<QuarantineDiscardResult> => {
    const key = itemId.trim().toLowerCase();
    const entry = store.get(key) ?? store.get(itemId);
    if (!entry) {
      return { ok: false, reason: "not_found" };
    }
    if (entry.item.profileId !== profileId) {
      return { ok: false, reason: "cross_profile" };
    }
    store.delete(entry.item.id);
    if (key !== entry.item.id) {
      store.delete(key);
    }
    return { ok: true };
  };

  const hasItem = async (itemId: string): Promise<boolean> => (
    store.has(itemId.trim().toLowerCase()) || store.has(itemId)
  );

  const readBytesById = async (itemId: string): Promise<Uint8Array | null> => {
    const entry = store.get(itemId.trim().toLowerCase()) ?? store.get(itemId);
    if (!entry || entry.item.profileId !== profileId) {
      return null;
    }
    return new Uint8Array(entry.bytes);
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
