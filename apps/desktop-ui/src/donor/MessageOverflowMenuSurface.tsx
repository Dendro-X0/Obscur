/**
 * U8 / MOP1 / T10 / PB8V1 — presentational message overflow menu (⋯ / More).
 * Portal float · ≠ Soft L3 invent · ≠ delete-for-everyone · ≠ Search rewrite.
 */

import { useRef, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP } from "../message-overflow-polish-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type {
  MessageBubbleOverflowActionId,
  MessageBubbleOverflowItem,
} from "../private-trust/chrome/build-message-bubble-overflow-items";
import { ComposerAnchoredFloat } from "./ComposerAnchoredFloat";

export type MessageOverflowMenuSurfaceProps = Readonly<{
  items: ReadonlyArray<MessageBubbleOverflowItem>;
  onAction: (id: MessageBubbleOverflowActionId) => void;
  disabled?: boolean;
  /** Donor densify — icon side control instead of text “More”. */
  variant?: "default" | "side";
}>;

export function MessageOverflowMenuSurface(props: MessageOverflowMenuSurfaceProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLSpanElement | null>(null);
  if (props.items.length === 0) {
    return null;
  }
  const disabled = props.disabled === true;
  const side = props.variant === "side";

  return (
    <div
      className={cn(
        "pt-message-overflow message-overflow-menu-surface message-overflow-menu-surface--mop1 message-overflow-menu-surface--pb8v1 relative inline-flex flex-col items-stretch gap-1",
        side ? "message-overflow-menu-side" : null,
      )}
      data-testid="message-overflow-menu"
      data-u8-donor="true"
      data-mop1={MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-variant={side ? "side" : "default"}
      data-open={open ? "true" : "false"}
    >
      <span ref={toggleRef} className="relative inline-flex">
        {side ? (
          <button
            type="button"
            className="message-bubble-side-btn"
            data-testid="message-overflow-toggle"
            disabled={disabled}
            aria-expanded={open}
            aria-label="More"
            data-open={open ? "true" : "false"}
            onClick={() => {
              setOpen((prev) => !prev);
            }}
          >
            <span aria-hidden>⋯</span>
          </button>
        ) : (
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-7 rounded-full px-2.5 text-[10px] font-bold"
            data-testid="message-overflow-toggle"
            disabled={disabled}
            aria-expanded={open}
            onClick={() => {
              setOpen((prev) => !prev);
            }}
          >
            More
          </Button>
        )}
      </span>
      <ComposerAnchoredFloat
        open={open}
        anchorRef={toggleRef}
        testId="message-overflow-panel"
        className="pt-message-overflow-float pt-message-overflow-float--mop1"
        widthPx={176}
        gapPx={6}
      >
        <div
          className="pt-message-overflow-panel pt-message-overflow-panel--mop1 min-w-[9rem] rounded-2xl border border-border/60 bg-card/95 p-1 shadow-lg backdrop-blur-xl"
          role="menu"
        >
          {props.items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              className="pt-message-overflow-item--mop1 flex w-full rounded-xl px-2.5 py-1.5 text-left text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
              data-testid="message-overflow-item"
              data-action={item.id}
              disabled={disabled}
              onClick={() => {
                props.onAction(item.id);
                setOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </ComposerAnchoredFloat>
    </div>
  );
}
