/**
 * R71 — export local thread as plaintext download.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ peer share invent · ≠ cloud backup invent.
 */

export type ThreadPlaintextLine = Readonly<{
  sentAtUnixMs?: number;
  direction?: string;
  senderLabel?: string;
  body: string;
}>;

export const formatThreadPlaintext = (
  lines: ReadonlyArray<ThreadPlaintextLine>,
): string => {
  if (lines.length === 0) {
    return "";
  }
  return lines
    .map((line) => {
      const when = typeof line.sentAtUnixMs === "number" && Number.isFinite(line.sentAtUnixMs)
        ? new Date(line.sentAtUnixMs).toISOString()
        : "";
      const who = (line.senderLabel ?? line.direction ?? "").trim();
      const prefix = [when, who].filter(Boolean).join(" · ");
      const body = typeof line.body === "string" ? line.body : "";
      return prefix ? `[${prefix}] ${body}` : body;
    })
    .join("\n");
};

export const downloadThreadPlaintext = (
  filename: string,
  text: string,
): boolean => {
  const name = filename.trim() || "thread.txt";
  if (typeof document === "undefined" || typeof URL === "undefined") {
    return false;
  }
  try {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = name.endsWith(".txt") ? name : `${name}.txt`;
    anchor.rel = "noopener";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(href);
    return true;
  } catch {
    return false;
  }
};
