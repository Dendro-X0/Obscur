/**
 * U8 — presentational message overflow menu (More + panel).
 * Props only · ≠ Soft L3 invent · ≠ delete-for-everyone · ≠ Tor Verified.
 */

import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import type {
  MessageBubbleOverflowActionId,
  MessageBubbleOverflowItem,
} from "../private-trust/chrome/build-message-bubble-overflow-items";

export type MessageOverflowMenuSurfaceProps = Readonly<{
  items: ReadonlyArray<MessageBubbleOverflowItem>;
  onAction: (id: MessageBubbleOverflowActionId) => void;
  disabled?: boolean;
}>;

export function MessageOverflowMenuSurface(props: MessageOverflowMenuSurfaceProps) {
  const [open, setOpen] = useState(false);
  if (props.items.length === 0) {
    return null;
  }
  const disabled = props.disabled === true;

  return (
    <div
      className="pt-message-overflow message-overflow-menu-surface relative inline-flex flex-col items-stretch gap-1"
      data-testid="message-overflow-menu"
      data-u8-donor="true"
      data-open={open ? "true" : "false"}
    >
      <div className="relative inline-flex">
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 px-2 text-[10px]"
          data-testid="message-overflow-toggle"
          disabled={disabled}
          aria-expanded={open}
          onClick={() => {
            setOpen((prev) => !prev);
          }}
        >
          More
        </Button>
        {open ? (
          <div
            className="pt-message-overflow-panel absolute bottom-full left-0 z-20 mb-1 min-w-[9rem] rounded-lg border border-black/10 bg-white p-1 shadow-md dark:border-white/10 dark:bg-zinc-950"
            data-testid="message-overflow-panel"
            role="menu"
          >
            {props.items.map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                className="flex w-full rounded-md px-2 py-1.5 text-left text-xs text-zinc-800 hover:bg-black/5 disabled:opacity-50 dark:text-zinc-100 dark:hover:bg-white/5"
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
        ) : null}
      </div>
    </div>
  );
}
