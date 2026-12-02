/**
 * U2 — map remaster QuarantineItem → MediaGalleryOverlayView items.
 * QuarantinePorts remain owner · ≠ AV invent · ≠ Soft L3 invent.
 */

import type { QuarantineItem } from "../quarantine/ports";
import {
  mediaGalleryKindFromMime,
  type MediaGalleryItem,
} from "./MediaGalleryOverlayView";

export const mapQuarantineItemsToMediaGallery = (
  items: ReadonlyArray<QuarantineItem>,
): ReadonlyArray<MediaGalleryItem> => (
  items.map((item) => ({
    id: item.id,
    label: item.fileName,
    kind: mediaGalleryKindFromMime(item.mimeType),
    previewUrl: null,
    allowPreview: item.allowPreview && item.contentAvailabilityState === "available",
  }))
);
