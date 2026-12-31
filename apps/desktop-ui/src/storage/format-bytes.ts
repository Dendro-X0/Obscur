/** R2 — human file size for quarantine / storage lists. */

export const formatByteLength = (byteLength: number): string => {
  if (!Number.isFinite(byteLength) || byteLength < 0) {
    return "0 B";
  }
  if (byteLength < 1024) {
    return `${byteLength} B`;
  }
  if (byteLength < 1024 * 1024) {
    return `${(byteLength / 1024).toFixed(byteLength < 10 * 1024 ? 1 : 0)} KB`;
  }
  return `${(byteLength / (1024 * 1024)).toFixed(1)} MB`;
};
