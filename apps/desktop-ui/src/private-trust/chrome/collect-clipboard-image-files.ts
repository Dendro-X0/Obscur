/**
 * MB1 — extract image/* files from a paste Clipboard/DataTransfer.
 * Stages via composer pending strip · ≠ media upload Pass · ≠ cross-device clipboard sync Pass.
 */

export function collectClipboardImageFiles(
  clipboardData: DataTransfer | null | undefined,
): File[] {
  if (!clipboardData) {
    return [];
  }

  const out: File[] = [];
  const seen = new Set<string>();

  const pushFile = (file: File | null | undefined) => {
    if (!file || !file.type.startsWith("image/")) {
      return;
    }
    const key = `${file.name}:${file.size}:${file.type}:${file.lastModified}`;
    if (seen.has(key)) {
      return;
    }
    seen.add(key);
    out.push(file);
  };

  const items = clipboardData.items;
  if (items && items.length > 0) {
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      if (!item || item.kind !== "file" || !item.type.startsWith("image/")) {
        continue;
      }
      pushFile(item.getAsFile());
    }
  }

  if (out.length === 0 && clipboardData.files && clipboardData.files.length > 0) {
    for (let i = 0; i < clipboardData.files.length; i += 1) {
      pushFile(clipboardData.files.item(i));
    }
  }

  return out;
}
