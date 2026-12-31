/**
 * HFR17 / PB8V1 — Trust secondary nav (People / Invitations / Blocked).
 * ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import {
  HUMAN_FIRST_HFR17_SCOPES,
  HUMAN_FIRST_HFR17_STAMP,
  type TrustScopeId,
} from "../human-first-remaster-hfr17";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type TrustScopeNavProps = Readonly<{
  active: TrustScopeId;
  counts: Readonly<Record<TrustScopeId, number>>;
  onChange: (id: TrustScopeId) => void;
  disabled?: boolean;
}>;

export function TrustScopeNav(props: TrustScopeNavProps) {
  return (
    <nav
      className={cn(
        "trust-scope-nav trust-scope-nav--pb8v1",
        "flex flex-wrap gap-2 border-b border-black/5 pb-2 dark:border-white/5",
      )}
      data-testid="trust-scope-nav"
      data-obscur-visual={`${HUMAN_FIRST_HFR17_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      aria-label="Trust sections"
    >
      {HUMAN_FIRST_HFR17_SCOPES.map((scope) => {
        const selected = props.active === scope.id;
        return (
          <button
            key={scope.id}
            type="button"
            role="tab"
            aria-selected={selected}
            data-active={selected ? "true" : "false"}
            data-testid={`trust-scope-${scope.id}`}
            className={cn(
              "trust-scope-tab inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors",
              selected
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
            )}
            disabled={props.disabled}
            onClick={() => props.onChange(scope.id)}
          >
            <span>{scope.label}</span>
            <span className="trust-scope-count text-xs opacity-80">{props.counts[scope.id]}</span>
          </button>
        );
      })}
    </nav>
  );
}
