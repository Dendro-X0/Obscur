/**
 * U15 — presentational http(s) URL tokenization for message bodies.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ link-preview invent.
 */

export type MessageBodyTextSegment = Readonly<{
  kind: "text";
  value: string;
}>;

export type MessageBodyLinkSegment = Readonly<{
  kind: "link";
  value: string;
  href: string;
}>;

export type MessageBodySegment = MessageBodyTextSegment | MessageBodyLinkSegment;

/** Conservative http(s) matcher · trailing punctuation stripped from href. */
const URL_RE = /https?:\/\/[^\s<>"']+/gi;
const TRAILING_PUNCT_RE = /[),.;:!?\]]+$/;

const normalizeHref = (raw: string): string => {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "";
  }
  return trimmed.replace(TRAILING_PUNCT_RE, "");
};

const pushText = (out: MessageBodySegment[], value: string): void => {
  if (!value) {
    return;
  }
  const prev = out[out.length - 1];
  if (prev?.kind === "text") {
    out[out.length - 1] = { kind: "text", value: `${prev.value}${value}` };
    return;
  }
  out.push({ kind: "text", value });
};

export const splitMessageBodyLinks = (body: string): ReadonlyArray<MessageBodySegment> => {
  if (!body) {
    return [];
  }
  const out: MessageBodySegment[] = [];
  let lastIndex = 0;
  const re = new RegExp(URL_RE.source, URL_RE.flags);
  for (const match of body.matchAll(re)) {
    const raw = match[0] ?? "";
    const index = match.index ?? 0;
    if (index > lastIndex) {
      pushText(out, body.slice(lastIndex, index));
    }
    const href = normalizeHref(raw);
    const trailing = raw.slice(href.length);
    if (href) {
      out.push({ kind: "link", value: href, href });
    }
    pushText(out, trailing);
    lastIndex = index + raw.length;
  }
  pushText(out, body.slice(lastIndex));
  return out.length > 0 ? out : [{ kind: "text", value: body }];
};
