/**
 * Local-first avatar pick — file → compact data URL for this hard profile.
 * Downscales so Identity Save fits device localStorage (≠ NIP-96 / relay upload Pass).
 */

/** Accept larger camera stills; we compress before residue write. */
export const LOCAL_AVATAR_MAX_BYTES = 5_000_000;
/** Longest edge after downscale · keeps face readable in chrome. */
export const LOCAL_AVATAR_MAX_EDGE_PX = 512;
/** Soft cap on stored data-URL chars (~localStorage-safe with other residue). */
export const LOCAL_AVATAR_STORE_MAX_CHARS = 350_000;
export const LOCAL_AVATAR_ACCEPT = "image/png,image/jpeg,image/webp,image/gif" as const;

export type LocalAvatarErrorReason = "not_image" | "too_large" | "read_failed";

export type LocalAvatarReadResult =
  | Readonly<{ ok: true; dataUrl: string; fileName: string }>
  | Readonly<{ ok: false; reason: LocalAvatarErrorReason }>;

const isQuotaLikeError = (error: unknown): boolean => {
  if (!error || typeof error !== "object") {
    return false;
  }
  const name = "name" in error ? String((error as { name?: unknown }).name ?? "") : "";
  const code = "code" in error ? Number((error as { code?: unknown }).code) : NaN;
  return name === "QuotaExceededError" || name === "NS_ERROR_DOM_QUOTA_REACHED" || code === 22;
};

export const isLocalStorageQuotaError = isQuotaLikeError;

const encodeCanvasAvatar = (
  canvas: HTMLCanvasElement,
): string | null => {
  let quality = 0.85;
  let dataUrl = canvas.toDataURL("image/jpeg", quality);
  while (dataUrl.length > LOCAL_AVATAR_STORE_MAX_CHARS && quality > 0.45) {
    quality -= 0.1;
    dataUrl = canvas.toDataURL("image/jpeg", quality);
  }
  if (dataUrl.length > LOCAL_AVATAR_STORE_MAX_CHARS) {
    return null;
  }
  return dataUrl;
};

/** Downscale a data URL (or re-encode oversized picks already in state). */
export const fitLocalAvatarDataUrl = async (dataUrl: string): Promise<string | null> => {
  const trimmed = dataUrl.trim();
  if (!trimmed.startsWith("data:image/")) {
    return null;
  }
  if (trimmed.length <= LOCAL_AVATAR_STORE_MAX_CHARS) {
    return trimmed;
  }
  if (typeof createImageBitmap !== "function" || typeof document === "undefined") {
    return null;
  }
  try {
    const response = await fetch(trimmed);
    const blob = await response.blob();
    const bitmap = await createImageBitmap(blob);
    const scale = Math.min(
      1,
      LOCAL_AVATAR_MAX_EDGE_PX / Math.max(bitmap.width, bitmap.height, 1),
    );
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return null;
    }
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
    return encodeCanvasAvatar(canvas);
  } catch {
    return null;
  }
};

const compressLocalAvatarFile = async (file: File): Promise<string | null> => {
  if (typeof createImageBitmap !== "function" || typeof document === "undefined") {
    return null;
  }
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
      1,
      LOCAL_AVATAR_MAX_EDGE_PX / Math.max(bitmap.width, bitmap.height, 1),
    );
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return null;
    }
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
    return encodeCanvasAvatar(canvas);
  } catch {
    return null;
  }
};

const readRawDataUrl = (file: File): Promise<string | null> => (
  new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => {
      resolve(null);
    };
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      resolve(dataUrl.startsWith("data:image/") ? dataUrl : null);
    };
    reader.readAsDataURL(file);
  })
);

export const readLocalAvatarFile = async (file: File): Promise<LocalAvatarReadResult> => {
  if (!file.type.startsWith("image/")) {
    return { ok: false, reason: "not_image" };
  }
  if (file.size > LOCAL_AVATAR_MAX_BYTES) {
    return { ok: false, reason: "too_large" };
  }
  const compressed = await compressLocalAvatarFile(file);
  if (compressed) {
    return { ok: true, dataUrl: compressed, fileName: file.name };
  }
  const raw = await readRawDataUrl(file);
  if (!raw) {
    return { ok: false, reason: "read_failed" };
  }
  if (raw.length > LOCAL_AVATAR_STORE_MAX_CHARS) {
    const fitted = await fitLocalAvatarDataUrl(raw);
    if (!fitted) {
      return { ok: false, reason: "too_large" };
    }
    return { ok: true, dataUrl: fitted, fileName: file.name };
  }
  return { ok: true, dataUrl: raw, fileName: file.name };
};

export const localAvatarErrorMessage = (reason: LocalAvatarErrorReason): string => {
  if (reason === "not_image") {
    return "Choose an image file (PNG, JPEG, WebP, or GIF).";
  }
  if (reason === "too_large") {
    return "Image must be under 5 MB for local storage.";
  }
  return "Could not read that image file.";
};

export const localAvatarSaveQuotaMessage = (): string => (
  "Could not save identity — local storage is full. Try a smaller profile picture."
);
