/**
 * U9 / PB8V1 — presentational composer quick-emoji strip (fixed set).
 * Props only · ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  MESSAGE_REACTION_EMOJI,
  type MessageReactionEmoji,
} from "../private-trust/chrome/message-reaction-emoji";

export type ComposerQuickEmojiSurfaceProps = Readonly<{
  onSelect: (emoji: MessageReactionEmoji) => void;
  disabled?: boolean;
  open?: boolean;
}>;

export function ComposerQuickEmojiSurface(props: ComposerQuickEmojiSurfaceProps) {
  if (props.open === false) {
    return null;
  }
  const disabled = props.disabled === true;

  return (
    <div
      className={cn(
        "pt-composer-quick-emoji composer-quick-emoji-surface composer-quick-emoji-surface--pb8v1",
        "flex flex-wrap gap-1 rounded-2xl border border-border/50 bg-card/70 p-1.5 backdrop-blur-md",
      )}
      data-testid="composer-quick-emoji-strip"
      data-u9-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="group"
      aria-label="Insert emoji"
    >
      {MESSAGE_REACTION_EMOJI.map((emoji) => (
        <button
          key={emoji}
          type="button"
          className="rounded-full px-1.5 py-1 text-lg leading-none hover:bg-black/5 disabled:opacity-50 dark:hover:bg-white/5"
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
