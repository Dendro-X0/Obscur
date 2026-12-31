/**
 * FFW2 — hydrate local thread attachment quarantine ids into preview object URLs.
 * Caller must revoke via returned disposer · ≠ AV invent · ≠ Soft L3 invent.
 */

import type { QuarantinePorts } from "../quarantine/ports";

export type HydrateThreadAttachmentPreviewsResult = Readonly<{
  byItemId: Readonly<Record<string, string>>;
  revokeAll: () => void;
}>;

export const hydrateThreadAttachmentPreviews = async (
  ports: QuarantinePorts,
  itemIds: ReadonlyArray<string>,
): Promise<HydrateThreadAttachmentPreviewsResult> => {
  const byItemId: Record<string, string> = {};
  const createdUrls: string[] = [];
  const unique = Array.from(
    new Set(
      itemIds
        .map((id) => id.trim().toLowerCase())
        .filter((id) => id.length > 0),
    ),
  );

  for (const itemId of unique) {
    try {
      const preview = await ports.createPreviewObjectUrl(itemId);
      if (preview.ok) {
        createdUrls.push(preview.objectUrl);
        byItemId[itemId] = preview.objectUrl;
      }
    } catch {
      // Preview denied / missing · leave unset · ≠ invent CDN URL
    }
  }

  return {
    byItemId,
    revokeAll: () => {
      for (const url of createdUrls) {
        ports.revokePreviewObjectUrl(url);
      }
    },
  };
};
