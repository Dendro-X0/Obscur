/**
 * U21 — presentational mime/fileName → composer pending kind.
 * ≠ Soft L3 invent · ≠ voice-note invent · ≠ Tor Verified · ≠ media upload Pass.
 */

export type ComposerPendingAttachmentKind = "image" | "video" | "audio" | "file";

const IMAGE_EXT = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".bmp", ".svg"] as const;
const VIDEO_EXT = [".mp4", ".webm", ".mov", ".mkv", ".m4v"] as const;
const AUDIO_EXT = [".mp3", ".wav", ".ogg", ".m4a", ".aac", ".flac", ".webm"] as const;

const hasExt = (name: string, extensions: ReadonlyArray<string>): boolean => {
  const lower = name.trim().toLowerCase();
  return extensions.some((ext) => lower.endsWith(ext));
};

export const classifyComposerPendingAttachmentKind = (params: Readonly<{
  mimeType?: string | null;
  fileName?: string | null;
}>): ComposerPendingAttachmentKind => {
  const mime = (params.mimeType ?? "").trim().toLowerCase();
  const fileName = (params.fileName ?? "").trim().toLowerCase();

  // Mime wins when present — .webm collides video/audio.
  if (mime.startsWith("image/")) {
    return "image";
  }
  if (mime.startsWith("video/")) {
    return "video";
  }
  if (mime.startsWith("audio/")) {
    return "audio";
  }
  if (hasExt(fileName, IMAGE_EXT)) {
    return "image";
  }
  if (hasExt(fileName, VIDEO_EXT)) {
    return "video";
  }
  if (hasExt(fileName, AUDIO_EXT)) {
    return "audio";
  }
  return "file";
};
