/**
 * C1 — presentational composer active-reply bar (snippet + cancel).
 * Props only · ≠ Soft L3 invent · ≠ multiparty reply Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";

export type ComposerReplyBarSurfaceProps = Readonly<{
  messageId: string;
  snippet: string;
  onClear?: () => void;
  disabled?: boolean;
  compact?: boolean;
}>;

export function ComposerReplyBarSurface(props: ComposerReplyBarSurfaceProps) {
  const snippet = props.snippet.trim() || "…";
  return (
    <div
      className={cn(
        "composer-reply-bar-surface flex flex-wrap items-center gap-2 rounded-md border border-black/10 px-2 py-1.5 text-xs dark:border-white/10",
        props.compact ? "gap-1.5" : "gap-2",
      )}
      data-testid="composer-reply-cue"
      data-c1-donor="true"
      data-message-id={props.messageId}
    >
      <span className="m-0 text-zinc-600 dark:text-zinc-300" data-testid="composer-reply-cue-text">
        Replying · {snippet}
      </span>
      {props.onClear ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="composer-reply-cancel"
          disabled={props.disabled === true}
          onClick={() => {
            props.onClear?.();
          }}
        >
          Cancel
        </Button>
      ) : null}
    </div>
  );
}
