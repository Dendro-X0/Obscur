/**
 * C1 / PB8V1 — presentational composer active-reply bar (snippet + cancel).
 * Props only · ≠ Soft L3 invent · ≠ multiparty reply Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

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
        "composer-reply-bar-surface composer-reply-bar-surface--pb8v1",
        "flex flex-wrap items-center gap-2 rounded-2xl border border-border/60 bg-card/70 px-3 py-2 text-xs backdrop-blur-md",
        props.compact ? "gap-1.5" : "gap-2",
      )}
      data-testid="composer-reply-cue"
      data-c1-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-message-id={props.messageId}
    >
      <span
        className="h-8 w-1 shrink-0 rounded-full bg-[color:var(--primary)]"
        aria-hidden
      />
      <span className="m-0 min-w-0 flex-1 truncate text-muted-foreground" data-testid="composer-reply-cue-text">
        Replying · {snippet}
      </span>
      {props.onClear ? (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="h-7 rounded-full px-2 text-[10px] font-bold"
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
