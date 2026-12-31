/**
 * FFW1 — vault media kind (image · video · audio · other).
 * Separate from U2 MediaKindFilter (image|other) to avoid breaking frozen contracts.
 */

export type VaultMediaKind = "image" | "video" | "audio" | "other";

export type VaultMediaKindFilter = "all" | VaultMediaKind;

export const classifyVaultMediaKind = (
  mimeType: string | null | undefined,
): VaultMediaKind => {
  const mime = (mimeType ?? "").trim().toLowerCase();
  if (mime.startsWith("image/")) {
    return "image";
  }
  if (mime.startsWith("video/")) {
    return "video";
  }
  if (mime.startsWith("audio/")) {
    return "audio";
  }
  return "other";
};

export const countVaultMediaByKind = (
  items: ReadonlyArray<Readonly<{ mimeType?: string | null }>>,
): Readonly<Record<VaultMediaKindFilter, number>> => {
  let image = 0;
  let video = 0;
  let audio = 0;
  let other = 0;
  for (const item of items) {
    switch (classifyVaultMediaKind(item.mimeType)) {
      case "image":
        image += 1;
        break;
      case "video":
        video += 1;
        break;
      case "audio":
        audio += 1;
        break;
      default:
        other += 1;
        break;
    }
  }
  return {
    all: items.length,
    image,
    video,
    audio,
    other,
  };
};

export const VAULT_MEDIA_KIND_CHIPS: ReadonlyArray<Readonly<{
  id: VaultMediaKindFilter;
  label: string;
}>> = [
  { id: "image", label: "Images" },
  { id: "video", label: "Videos" },
  { id: "audio", label: "Audio" },
  { id: "other", label: "Others" },
] as const;

export const VAULT_LOCATION_SCOPES: ReadonlyArray<Readonly<{
  id: "all" | "local" | "remote" | "favorites" | "removed";
  label: string;
}>> = [
  { id: "all", label: "All" },
  { id: "local", label: "Local" },
  { id: "remote", label: "Remote" },
  { id: "favorites", label: "Favorites" },
  { id: "removed", label: "Removed" },
] as const;
