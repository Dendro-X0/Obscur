/**
 * U24 / U90 — presentational composer quick-emoji strip (fixed set).
 * ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Tor Verified · ≠ emoji-picker dump.
 * U90 L-BATCH quick-emoji cues · ≠ reaction sync Pass.
 */

import { formatComposerQuickEmojiDisabledCueLabel } from "./format-composer-quick-emoji-disabled-cue-label";
import { formatComposerQuickEmojiOpenCueLabel } from "./format-composer-quick-emoji-open-cue-label";
import { formatComposerQuickEmojiPresentCueLabel } from "./format-composer-quick-emoji-present-cue-label";
import { formatComposerQuickEmojiSelectCueLabel } from "./format-composer-quick-emoji-select-cue-label";
import { formatComposerQuickEmojiStripCueLabel } from "./format-composer-quick-emoji-strip-cue-label";
import {
  MESSAGE_REACTION_EMOJI,
  type MessageReactionEmoji,
} from "./message-reaction-emoji";
import { ComposerQuickEmojiDisabledCueView } from "./ComposerQuickEmojiDisabledCueView";
import { ComposerQuickEmojiOpenCueView } from "./ComposerQuickEmojiOpenCueView";
import { ComposerQuickEmojiPresentCueView } from "./ComposerQuickEmojiPresentCueView";
import { ComposerQuickEmojiSelectCueView } from "./ComposerQuickEmojiSelectCueView";
import { ComposerQuickEmojiStripCueView } from "./ComposerQuickEmojiStripCueView";

export type ComposerQuickEmojiStripProps = Readonly<{
  onSelect: (emoji: MessageReactionEmoji) => void;
  disabled?: boolean;
  open?: boolean;
}>;

export function ComposerQuickEmojiStrip(props: ComposerQuickEmojiStripProps) {
  if (props.open === false) {
    return null;
  }
  const disabled = props.disabled === true;

  return (
    <div
      className="pt-composer-quick-emoji flex flex-wrap gap-1"
      data-testid="composer-quick-emoji-strip"
      role="group"
      aria-label="Insert emoji"
    >
      <ComposerQuickEmojiOpenCueView
        label={formatComposerQuickEmojiOpenCueLabel(props.open)}
      />
      <ComposerQuickEmojiPresentCueView
        label={formatComposerQuickEmojiPresentCueLabel(true)}
      />
      <ComposerQuickEmojiDisabledCueView
        label={formatComposerQuickEmojiDisabledCueLabel(disabled)}
      />
      <ComposerQuickEmojiSelectCueView
        label={formatComposerQuickEmojiSelectCueLabel(typeof props.onSelect === "function")}
      />
      <ComposerQuickEmojiStripCueView
        label={formatComposerQuickEmojiStripCueLabel(true)}
      />
      {MESSAGE_REACTION_EMOJI.map((emoji) => (
        <button
          key={emoji}
          type="button"
          className="rounded-lg px-1.5 py-0.5 text-lg leading-none hover:bg-black/5 disabled:opacity-50 dark:hover:bg-white/5"
          data-testid="composer-quick-emoji"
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
