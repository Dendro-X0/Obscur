/**
 * U23 / U91 — presentational fixed emoji reaction picker.
 * ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Tor Verified.
 * U91 L-BATCH reaction-picker cues · ≠ reaction sync Pass · ≠ emoji-picker dump.
 */

import { formatMessageReactionPickerCueLabel } from "./format-message-reaction-picker-cue-label";
import { formatMessageReactionPickerDisabledCueLabel } from "./format-message-reaction-picker-disabled-cue-label";
import { formatMessageReactionPickerOpenCueLabel } from "./format-message-reaction-picker-open-cue-label";
import { formatMessageReactionPickerPresentCueLabel } from "./format-message-reaction-picker-present-cue-label";
import { formatMessageReactionPickerSelectCueLabel } from "./format-message-reaction-picker-select-cue-label";
import {
  MESSAGE_REACTION_EMOJI,
  type MessageReactionEmoji,
} from "./message-reaction-emoji";
import { MessageReactionPickerCueView } from "./MessageReactionPickerCueView";
import { MessageReactionPickerDisabledCueView } from "./MessageReactionPickerDisabledCueView";
import { MessageReactionPickerOpenCueView } from "./MessageReactionPickerOpenCueView";
import { MessageReactionPickerPresentCueView } from "./MessageReactionPickerPresentCueView";
import { MessageReactionPickerSelectCueView } from "./MessageReactionPickerSelectCueView";

export type MessageReactionPickerViewProps = Readonly<{
  onSelect: (emoji: MessageReactionEmoji) => void;
  disabled?: boolean;
  open?: boolean;
}>;

export function MessageReactionPickerView(props: MessageReactionPickerViewProps) {
  if (props.open === false) {
    return null;
  }
  const disabled = props.disabled === true;

  return (
    <div
      className="pt-message-reaction-picker flex flex-wrap gap-1 rounded-xl border border-black/10 bg-white p-1.5 dark:border-white/10 dark:bg-zinc-950"
      data-testid="message-reaction-picker"
      role="group"
      aria-label="Add reaction"
    >
      <MessageReactionPickerOpenCueView
        label={formatMessageReactionPickerOpenCueLabel(props.open)}
      />
      <MessageReactionPickerPresentCueView
        label={formatMessageReactionPickerPresentCueLabel(true)}
      />
      <MessageReactionPickerDisabledCueView
        label={formatMessageReactionPickerDisabledCueLabel(disabled)}
      />
      <MessageReactionPickerSelectCueView
        label={formatMessageReactionPickerSelectCueLabel(
          typeof props.onSelect === "function",
        )}
      />
      <MessageReactionPickerCueView
        label={formatMessageReactionPickerCueLabel(true)}
      />
      {MESSAGE_REACTION_EMOJI.map((emoji) => (
        <button
          key={emoji}
          type="button"
          className="rounded-lg px-1.5 py-0.5 text-lg leading-none hover:bg-black/5 disabled:opacity-50 dark:hover:bg-white/5"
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
