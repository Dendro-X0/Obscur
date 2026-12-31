/**
 * G4b — browser save-as via temporary download link.
 * ≠ OS shell open · Soft L3 / AV not claimed.
 */

export type BrowserSaveAsParams = Readonly<{
  fileName: string;
  mimeType: string;
  bytes: Uint8Array;
}>;

export type BrowserSaveAsFn = (params: BrowserSaveAsParams) => boolean;

const toArrayBuffer = (bytes: Uint8Array): ArrayBuffer => {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
};

/**
 * Triggers a user download. Returns false when document/URL APIs unavailable.
 * Does not call shell open helpers.
 */
export const browserSaveAsDownload: BrowserSaveAsFn = (params) => {
  if (typeof document === "undefined" || typeof URL === "undefined") {
    return false;
  }
  const fileName = params.fileName.trim() || "download.bin";
  const mimeType = params.mimeType.trim() || "application/octet-stream";
  const blob = new Blob([toArrayBuffer(params.bytes)], { type: mimeType });
  const objectUrl = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = fileName;
    anchor.rel = "noopener";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    return true;
  } catch {
    return false;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
};
