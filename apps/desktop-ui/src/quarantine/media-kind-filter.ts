/**
 * U2 — presentational media kind filter (mime-only).
 * Donor cue: PWA media-gallery filter chips — no Messaging types / i18n.
 */

export type MediaKindFilter = "all" | "image" | "other";

export type MediaKindFilterable = Readonly<{
  mimeType?: string | null;
}>;

export function classifyMediaKind(
  mimeType: string | null | undefined,
): "image" | "other" {
  const mime = (mimeType ?? "").trim().toLowerCase();
  if (mime.startsWith("image/")) {
    return "image";
  }
  return "other";
}

export function matchesMediaKindFilter(
  item: MediaKindFilterable,
  filter: MediaKindFilter,
): boolean {
  if (filter === "all") {
    return true;
  }
  return classifyMediaKind(item.mimeType) === filter;
}

export function filterMediaByKind<T extends MediaKindFilterable>(
  items: ReadonlyArray<T>,
  filter: MediaKindFilter,
): ReadonlyArray<T> {
  return items.filter((item) => matchesMediaKindFilter(item, filter));
}

export function countMediaByKind(
  items: ReadonlyArray<MediaKindFilterable>,
): Readonly<Record<MediaKindFilter, number>> {
  let image = 0;
  let other = 0;
  for (const item of items) {
    if (classifyMediaKind(item.mimeType) === "image") {
      image += 1;
    } else {
      other += 1;
    }
  }
  return {
    all: items.length,
    image,
    other,
  };
}

export const MEDIA_KIND_FILTERS: ReadonlyArray<Readonly<{
  id: MediaKindFilter;
  label: string;
}>> = [
  { id: "all", label: "All" },
  { id: "image", label: "Images" },
  { id: "other", label: "Other" },
];
