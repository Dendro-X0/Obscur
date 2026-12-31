/**
 * R70 — local reply / quote composer cue.
 * Device UI only · ≠ Soft L3 invent · ≠ Continuity invent · ≠ multiparty reply Pass · ≠ wire reply sync.
 */

export type ReplyQuoteCue = Readonly<{
  messageId: string;
  body: string;
}>;

const SNIPPET_MAX = 120;

export const truncateReplySnippet = (body: string, max = SNIPPET_MAX): string => {
  const trimmed = body.trim().replace(/\s+/g, " ");
  if (!trimmed) {
    return "";
  }
  if (trimmed.length <= max) {
    return trimmed;
  }
  return `${trimmed.slice(0, Math.max(0, max - 1))}…`;
};

/** Prefixed quote block for local send body · not a protocol reply envelope. */
export const formatReplyQuotedPlaintext = (
  cue: ReplyQuoteCue | null | undefined,
  draft: string,
): string => {
  const body = draft.trim();
  if (!cue) {
    return body;
  }
  const snippet = truncateReplySnippet(cue.body);
  if (!snippet) {
    return body;
  }
  const quoted = snippet
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
  return body ? `${quoted}\n\n${body}` : quoted;
};
