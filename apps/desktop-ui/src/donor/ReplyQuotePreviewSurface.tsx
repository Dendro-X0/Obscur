/**
 * U10 / PB8V1 — presentational in-bubble reply quote preview.
 * Props only · ≠ Soft L3 invent · ≠ multiparty reply Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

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
      className={cn(
        "pt-reply-quote-preview reply-quote-preview-surface reply-quote-preview-surface--pb8v1",
        "mb-1 flex gap-2 rounded-xl border border-black/5 bg-black/[0.04] px-2.5 py-1.5 dark:border-white/10 dark:bg-white/[0.06]",
      )}
      data-testid="reply-quote-preview"
      data-u10-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      cite="local-reply-cue"
    >
      <span
        className="mt-0.5 h-auto w-0.5 shrink-0 self-stretch rounded-full bg-[color:var(--primary)]"
        aria-hidden
      />
      <span className="min-w-0 flex-1">
        <span
          className="pt-reply-quote-preview-label block text-[9px] font-bold uppercase tracking-widest text-muted-foreground"
          data-testid="reply-quote-preview-label"
        >
          Reply
        </span>
        <span
          className="pt-reply-quote-preview-snippet block truncate text-[11px] text-foreground/80"
          data-testid="reply-quote-preview-snippet"
        >
          {snippet}
        </span>
      </span>
    </blockquote>
  );
}
