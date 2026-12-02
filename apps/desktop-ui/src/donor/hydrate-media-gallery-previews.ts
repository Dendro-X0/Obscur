/**
 * U3 — hydrate MediaGallery items with quarantine preview object URLs.
 * Caller must revoke via returned disposer · ≠ AV invent · ≠ Soft L3 invent.
 */

import type { QuarantineItem, QuarantinePorts } from "../quarantine/ports";
import type { MediaGalleryItem } from "./MediaGalleryOverlayView";
import { mapQuarantineItemsToMediaGallery } from "./map-quarantine-to-media-gallery";

export type HydrateMediaGalleryPreviewsResult = Readonly<{
  items: ReadonlyArray<MediaGalleryItem>;
  revokeAll: () => void;
}>;

export const hydrateMediaGalleryPreviews = async (
  ports: QuarantinePorts,
  quarantineItems: ReadonlyArray<QuarantineItem>,
): Promise<HydrateMediaGalleryPreviewsResult> => {
  const base = mapQuarantineItemsToMediaGallery(quarantineItems);
  const createdUrls: string[] = [];
  const items: MediaGalleryItem[] = [];

  for (let i = 0; i < quarantineItems.length; i += 1) {
    const source = quarantineItems[i]!;
    const mapped = base[i]!;
    if (!mapped.allowPreview) {
      items.push(mapped);
      continue;
    }
    try {
      const preview = await ports.createPreviewObjectUrl(source.id);
      if (preview.ok) {
        createdUrls.push(preview.objectUrl);
        items.push({ ...mapped, previewUrl: preview.objectUrl });
      } else {
        items.push(mapped);
      }
    } catch {
      items.push(mapped);
    }
  }

  return {
    items,
    revokeAll: () => {
      for (const url of createdUrls) {
        ports.revokePreviewObjectUrl(url);
      }
    },
  };
};
