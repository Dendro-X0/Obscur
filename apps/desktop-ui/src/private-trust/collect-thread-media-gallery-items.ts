/**
 * MGD1 — collect thread attachment pointers into MediaGalleryOverlay items.
 * Donor densify · Soft L3 invent not claimed · ≠ AV Pass · ≠ DHT invent.
 */

import {
  mediaGalleryKindFromMime,
  type MediaGalleryItem,
} from "../donor/MediaGalleryOverlayView";
import type { PrivateTrustMessageRow } from "./ports";

export const collectThreadMediaGalleryItems = (params: Readonly<{
  messages: ReadonlyArray<PrivateTrustMessageRow>;
  previewByItemId?: Readonly<Record<string, string>>;
}>): ReadonlyArray<MediaGalleryItem> => {
  const out: MediaGalleryItem[] = [];
  const seen = new Set<string>();
  for (const message of params.messages) {
    const attachment = message.attachment;
    if (!attachment) {
      continue;
    }
    const id = attachment.quarantineItemId.trim().toLowerCase();
    if (!id || seen.has(id)) {
      continue;
    }
    seen.add(id);
    const previewUrl = params.previewByItemId?.[id] ?? null;
    const available = attachment.contentAvailabilityState === "available";
    out.push({
      id,
      label: attachment.fileName.trim() || id.slice(0, 12),
      kind: mediaGalleryKindFromMime(attachment.mimeType),
      previewUrl,
      allowPreview: Boolean(previewUrl) || available,
    });
  }
  return out;
};

export const findThreadMessageIdForAttachment = (
  messages: ReadonlyArray<PrivateTrustMessageRow>,
  quarantineItemId: string,
): string | null => {
  const id = quarantineItemId.trim().toLowerCase();
  if (!id) {
    return null;
  }
  for (const message of messages) {
    const chip = message.attachment?.quarantineItemId.trim().toLowerCase();
    if (chip === id) {
      return message.id;
    }
  }
  return null;
};
