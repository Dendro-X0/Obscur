/**
 * U10 — presentational in-bubble reply quote preview.
 * Props only · ≠ Soft L3 invent · ≠ multiparty reply Pass · ≠ Tor Verified.
 */

export type ReplyQuotePreviewSurfaceProps = Readonly<{
  snippet: string;
}>;

export function ReplyQuotePreviewSurface(props: ReplyQuotePreviewSurfaceProps) {
  const snippet = props.snippet.trim();
  if (!snippet) {
    return null;
  }
  return (
    <blockquote
      className="pt-reply-quote-preview reply-quote-preview-surface"
      data-testid="reply-quote-preview"
      data-u10-donor="true"
      cite="local-reply-cue"
    >
      <span
        className="pt-reply-quote-preview-label muted"
        data-testid="reply-quote-preview-label"
      >
        Reply
      </span>
      <span
        className="pt-reply-quote-preview-snippet"
        data-testid="reply-quote-preview-snippet"
      >
        {snippet}
      </span>
    </blockquote>
  );
}
