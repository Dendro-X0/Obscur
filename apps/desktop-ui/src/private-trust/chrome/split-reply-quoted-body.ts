/**
 * U20 — split local R70 `> quote` prefix from message body for presentational chrome.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ multiparty reply Pass · ≠ wire reply sync.
 */

export type ReplyQuotedBodyParts = Readonly<{
  quoteSnippet: string;
  remainder: string;
}>;

export const splitReplyQuotedBody = (body: string): ReplyQuotedBodyParts => {
  const normalized = body.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const quoteLines: string[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index] ?? "";
    if (!/^>\s?/.test(line)) {
      break;
    }
    quoteLines.push(line.replace(/^>\s?/, ""));
    index += 1;
  }
  if (quoteLines.length === 0) {
    return { quoteSnippet: "", remainder: body };
  }
  if (index < lines.length && (lines[index] ?? "").trim() === "") {
    index += 1;
  }
  return {
    quoteSnippet: quoteLines.join("\n").trim(),
    remainder: lines.slice(index).join("\n"),
  };
};
