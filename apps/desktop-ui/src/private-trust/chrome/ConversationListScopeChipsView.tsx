/**
 * U28 / U84 — presentational conversation-list scope chip strip.
 * ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Tor Verified · ≠ MainShell.
 * U84 L-BATCH chips + disabled cues · ≠ sync Pass.
 */

import type {
  ConversationListScopeChip,
  ConversationListScopeId,
} from "./build-conversation-list-scope-chips";
import { ConversationListScopeChipsCueView } from "./ConversationListScopeChipsCueView";
import { ConversationListScopeDisabledCueView } from "./ConversationListScopeDisabledCueView";
import { formatConversationListScopeChipsCueLabel } from "./format-conversation-list-scope-chips-cue-label";
import { formatConversationListScopeDisabledCueLabel } from "./format-conversation-list-scope-disabled-cue-label";

export type ConversationListScopeChipsViewProps = Readonly<{
  chips: ReadonlyArray<ConversationListScopeChip>;
  onToggle: (id: ConversationListScopeId) => void;
  disabled?: boolean;
}>;

export function ConversationListScopeChipsView(props: ConversationListScopeChipsViewProps) {
  if (props.chips.length === 0) {
    return null;
  }
  const disabled = props.disabled === true;
  return (
    <div
      className="pt-conversation-list-scope-chips flex flex-wrap gap-1"
      data-testid="conversation-list-scope-chips"
      role="group"
      aria-label="Conversation list scopes"
    >
      <ConversationListScopeChipsCueView
        label={formatConversationListScopeChipsCueLabel(true)}
      />
      <ConversationListScopeDisabledCueView
        label={formatConversationListScopeDisabledCueLabel(disabled)}
      />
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
