/**
 * U7 — presentational conversation-list scope chip bar.
 * Props only · ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";
import type {
  ConversationListScopeChip,
  ConversationListScopeId,
} from "../private-trust/chrome/build-conversation-list-scope-chips";

export type ConversationListScopeBarProps = Readonly<{
  chips: ReadonlyArray<ConversationListScopeChip>;
  onToggle: (id: ConversationListScopeId) => void;
  disabled?: boolean;
  className?: string;
}>;

export function ConversationListScopeBar(props: ConversationListScopeBarProps) {
  if (props.chips.length === 0) {
    return null;
  }
  const disabled = props.disabled === true;
  return (
    <div
      className={cn(
        "pt-conversation-list-scope-chips",
        "conversation-list-scope-bar",
        "flex flex-wrap gap-1",
        props.className,
      )}
      data-testid="conversation-list-scope-chips"
      data-u7-donor="true"
      role="group"
      aria-label="Conversation list scopes"
    >
      {props.chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          className="pt-conversation-list-scope-chip rounded-md border border-black/10 px-2 py-1 text-[10px] font-medium text-zinc-700 hover:bg-black/5 disabled:opacity-50 data-[active=true]:border-zinc-500 data-[active=true]:bg-zinc-100 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/5 dark:data-[active=true]:border-zinc-400 dark:data-[active=true]:bg-zinc-800"
          data-testid="conversation-list-scope-chip"
          data-scope={chip.id}
          data-active={chip.active ? "true" : "false"}
          disabled={disabled}
          aria-pressed={chip.active}
          onClick={() => {
            props.onToggle(chip.id);
          }}
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}
