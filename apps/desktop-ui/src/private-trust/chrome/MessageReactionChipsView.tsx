/**
 * U23 / U92 — presentational reaction chips row.
 * ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Tor Verified.
 * U92 L-BATCH reaction-chips cues · ≠ reaction sync Pass.
 */

import { cn } from "@dweb/ui-kit/cn";
import { formatMessageReactionChipsCountCueLabel } from "./format-message-reaction-chips-count-cue-label";
import { formatMessageReactionChipsDisabledCueLabel } from "./format-message-reaction-chips-disabled-cue-label";
import { formatMessageReactionChipsOutgoingCueLabel } from "./format-message-reaction-chips-outgoing-cue-label";
import { formatMessageReactionChipsPresentCueLabel } from "./format-message-reaction-chips-present-cue-label";
import { formatMessageReactionChipsToggleCueLabel } from "./format-message-reaction-chips-toggle-cue-label";
import type { MessageReactionEmoji } from "./message-reaction-emoji";
import { MessageReactionChipsCountCueView } from "./MessageReactionChipsCountCueView";
import { MessageReactionChipsDisabledCueView } from "./MessageReactionChipsDisabledCueView";
import { MessageReactionChipsOutgoingCueView } from "./MessageReactionChipsOutgoingCueView";
import { MessageReactionChipsPresentCueView } from "./MessageReactionChipsPresentCueView";
import { MessageReactionChipsToggleCueView } from "./MessageReactionChipsToggleCueView";
import { normalizeMessageReactionChips } from "./normalize-message-reaction-chips";

export type MessageReactionChipsViewProps = Readonly<{
  reactions: Readonly<Partial<Record<string, number>>> | null | undefined;
  outgoing?: boolean;
  onToggle?: (emoji: MessageReactionEmoji) => void;
  disabled?: boolean;
}>;

export function MessageReactionChipsView(props: MessageReactionChipsViewProps) {
  const chips = normalizeMessageReactionChips(props.reactions);
  if (chips.length === 0) {
    return null;
  }
  const disabled = props.disabled === true;
  const outgoing = props.outgoing === true;

  return (
    <div
      className="pt-message-reaction-chips flex flex-wrap gap-1"
      data-testid="message-reaction-chips"
      data-count={String(chips.length)}
    >
      <MessageReactionChipsPresentCueView
        label={formatMessageReactionChipsPresentCueLabel(true)}
      />
      <MessageReactionChipsCountCueView
        label={formatMessageReactionChipsCountCueLabel(chips.length)}
      />
      <MessageReactionChipsToggleCueView
        label={formatMessageReactionChipsToggleCueLabel(Boolean(props.onToggle))}
      />
      <MessageReactionChipsDisabledCueView
        label={formatMessageReactionChipsDisabledCueLabel(disabled)}
      />
      <MessageReactionChipsOutgoingCueView
        label={formatMessageReactionChipsOutgoingCueLabel(outgoing)}
      />
      {chips.map((chip) => (
        <button
          key={chip.emoji}
          type="button"
          className={cn(
            "pt-message-reaction-chip inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs",
            outgoing
              ? "border-black/10 bg-white/70 text-zinc-800 dark:border-white/15 dark:bg-zinc-900/80 dark:text-zinc-100"
              : "border-black/10 bg-white text-zinc-800 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-100",
          )}
          data-testid="message-reaction-chip"
          data-emoji={chip.emoji}
          disabled={disabled || !props.onToggle}
          onClick={() => {
            props.onToggle?.(chip.emoji);
          }}
        >
          <span aria-hidden>{chip.emoji}</span>
          <span className="text-[10px] opacity-70" data-testid="message-reaction-chip-count">
            {chip.count}
          </span>
        </button>
      ))}
    </div>
  );
}
