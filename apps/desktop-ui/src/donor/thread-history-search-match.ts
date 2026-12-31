/**
 * U25 / donor densify — local thread history match (text + media file names).
 * Device-local only · ≠ Soft L3 invent · ≠ cloud search invent · ≠ search Pass.
 */

export type ThreadHistorySearchableMessage = Readonly<{
  id: string;
  body: string;
  attachmentFileName?: string | null;
  attachmentMimeType?: string | null;
}>;

export type ThreadHistorySearchMatch = Readonly<{
  id: string;
  label: string;
  kind: "text" | "media";
}>;

const previewLabel = (text: string, limit = 96): string => {
  const trimmed = text.replace(/\s+/g, " ").trim();
  if (trimmed.length <= limit) {
    return trimmed;
  }
  return `${trimmed.slice(0, Math.max(0, limit - 1))}…`;
};

export const matchThreadHistorySearch = (
  rows: ReadonlyArray<ThreadHistorySearchableMessage>,
  query: string,
  limit = 40,
): ReadonlyArray<ThreadHistorySearchMatch> => {
  const needle = query.trim().toLowerCase();
  if (!needle || limit <= 0) {
    return [];
  }
  const out: ThreadHistorySearchMatch[] = [];
  for (const row of rows) {
    const id = row.id.trim();
    if (!id) {
      continue;
    }
    const fileName = (row.attachmentFileName ?? "").trim();
    const mime = (row.attachmentMimeType ?? "").trim();
    const body = (row.body ?? "").trim();
    const mediaHay = `${fileName} ${mime}`.toLowerCase();
    const bodyHay = body.toLowerCase();
    const mediaHit = Boolean(fileName || mime) && mediaHay.includes(needle);
    const textHit = bodyHay.includes(needle);
    if (!mediaHit && !textHit) {
      continue;
    }
    out.push({
      id,
      kind: mediaHit && !textHit ? "media" : (mediaHit ? "media" : "text"),
      label: mediaHit && fileName
        ? previewLabel(fileName)
        : previewLabel(body || fileName || id),
    });
    if (out.length >= limit) {
      break;
    }
  }
  return out;
};
