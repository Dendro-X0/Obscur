/**
 * U8 / MOP1 / T10 / PB8V1 — presentational fixed emoji reaction picker.
 * Props only · ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP } from "../message-overflow-polish-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  MESSAGE_REACTION_EMOJI,
  type MessageReactionEmoji,
} from "../private-trust/chrome/message-reaction-emoji";

export type MessageReactionPickerSurfaceProps = Readonly<{
  onSelect: (emoji: MessageReactionEmoji) => void;
  disabled?: boolean;
  open?: boolean;
}>;

export function MessageReactionPickerSurface(props: MessageReactionPickerSurfaceProps) {
  if (props.open === false) {
    return null;
  }
  const disabled = props.disabled === true;

  return (
    <div
      className={cn(
        "pt-message-reaction-picker message-reaction-picker-surface message-reaction-picker-surface--mop1 message-reaction-picker-surface--pb8v1",
        "flex flex-wrap gap-1 rounded-2xl border border-border/60 bg-card/95 p-1.5 shadow-lg backdrop-blur-xl",
      )}
      data-testid="message-reaction-picker"
      data-u8-donor="true"
      data-mop1={MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      role="group"
      aria-label="Add reaction"
    >
      {MESSAGE_REACTION_EMOJI.map((emoji) => (
        <button
          key={emoji}
          type="button"
          className="rounded-full px-1.5 py-0.5 text-lg leading-none text-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
          data-testid="message-reaction-picker-emoji"
          data-emoji={emoji}
          disabled={disabled}
          onClick={() => {
            props.onSelect(emoji);
          }}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
