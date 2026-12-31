/**
 * U7 / PB8V1 — presentational conversation-list scope chip bar.
 * Props only · ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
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
        "pt-conversation-list-scope-chips conversation-list-scope-bar conversation-list-scope-bar--pb8v1",
        "flex flex-wrap gap-1.5",
        props.className,
      )}
      data-testid="conversation-list-scope-chips"
      data-u7-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="group"
      aria-label="Conversation list scopes"
    >
      {props.chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          className={cn(
            "pt-conversation-list-scope-chip rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide transition-colors",
            "border-border/70 text-muted-foreground hover:bg-muted/60 disabled:opacity-50",
            "data-[active=true]:border-foreground/20 data-[active=true]:bg-card data-[active=true]:text-foreground data-[active=true]:shadow-sm",
          )}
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
