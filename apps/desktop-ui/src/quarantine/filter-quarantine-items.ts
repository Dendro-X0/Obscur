/**
 * R76 — local quarantine text filter polish.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ AV invent.
 */

import type { QuarantineItem } from "./ports";

export const filterQuarantineItems = (
  items: ReadonlyArray<QuarantineItem>,
  query: string,
): ReadonlyArray<QuarantineItem> => {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return items;
  }
  return items.filter((item) => {
    const haystack = [
      item.fileName,
      item.mimeType,
      item.id,
      item.quarantineRelativePath ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
};
