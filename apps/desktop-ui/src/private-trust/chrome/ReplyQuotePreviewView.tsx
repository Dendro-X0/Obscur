/**
 * U20 — presentational in-bubble reply quote preview (props-driven).
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ multiparty reply Pass · ≠ wire reply sync.
 */

export type ReplyQuotePreviewViewProps = Readonly<{
  snippet: string;
}>;

export function ReplyQuotePreviewView(props: ReplyQuotePreviewViewProps) {
  const snippet = props.snippet.trim();
  if (!snippet) {
    return null;
  }
  return (
    <blockquote
      className="pt-reply-quote-preview"
      data-testid="reply-quote-preview"
      cite="local-reply-cue"
    >
      <span className="pt-reply-quote-preview-label muted" data-testid="reply-quote-preview-label">
        Reply
      </span>
      <span className="pt-reply-quote-preview-snippet" data-testid="reply-quote-preview-snippet">
        {snippet}
      </span>
    </blockquote>
  );
}
