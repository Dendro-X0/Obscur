/**
 * U8 / PB8V1 — presentational reaction chips row.
 * Props only · ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type { MessageReactionEmoji } from "../private-trust/chrome/message-reaction-emoji";
import { normalizeMessageReactionChips } from "../private-trust/chrome/normalize-message-reaction-chips";

export type MessageReactionChipsSurfaceProps = Readonly<{
  reactions: Readonly<Partial<Record<string, number>>> | null | undefined;
  outgoing?: boolean;
  onToggle?: (emoji: MessageReactionEmoji) => void;
  disabled?: boolean;
}>;

export function MessageReactionChipsSurface(props: MessageReactionChipsSurfaceProps) {
  const chips = normalizeMessageReactionChips(props.reactions);
  if (chips.length === 0) {
    return null;
  }
  const disabled = props.disabled === true;
  const outgoing = props.outgoing === true;

  return (
    <div
      className={cn(
        "pt-message-reaction-chips message-reaction-chips-surface message-reaction-chips-surface--pb8v1",
        "flex flex-wrap gap-1",
      )}
      data-testid="message-reaction-chips"
      data-u8-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-count={String(chips.length)}
    >
      {chips.map((chip) => (
        <button
          key={chip.emoji}
          type="button"
          className={cn(
            "pt-message-reaction-chip inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs shadow-sm backdrop-blur-sm",
            outgoing
              ? "border-black/10 bg-white/75 text-zinc-800 dark:border-white/15 dark:bg-zinc-900/85 dark:text-zinc-100"
              : "border-black/10 bg-white/90 text-zinc-800 dark:border-white/10 dark:bg-zinc-800/90 dark:text-zinc-100",
          )}
          data-testid="message-reaction-chip"
          data-emoji={chip.emoji}
          disabled={disabled || !props.onToggle}
          onClick={() => {
            props.onToggle?.(chip.emoji);
          }}
        >
          <span aria-hidden>{chip.emoji}</span>
          <span className="text-[10px] font-bold opacity-70" data-testid="message-reaction-chip-count">
            {chip.count}
          </span>
        </button>
      ))}
    </div>
  );
}
