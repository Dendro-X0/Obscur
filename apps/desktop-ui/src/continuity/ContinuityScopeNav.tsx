/**
 * HFR20 / PB8V1 — Continuity scope nav (Backup / Devices / Pair / Lab).
 * Remaster ports only · ≠ Continuity Pass invent · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import {
  HUMAN_FIRST_HFR20_SCOPES,
  HUMAN_FIRST_HFR20_STAMP,
  type ContinuityScopeId,
} from "../human-first-remaster-hfr20";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ContinuityScopeNavProps = Readonly<{
  active: ContinuityScopeId;
  onChange: (scope: ContinuityScopeId) => void;
  disabled?: boolean;
  deviceCount?: number;
  /** SFI5 — hide Lab soak chip on stranger demoFace. */
  hideLab?: boolean;
}>;

export function ContinuityScopeNav(props: ContinuityScopeNavProps) {
  const scopes = props.hideLab === true
    ? HUMAN_FIRST_HFR20_SCOPES.filter((scope) => scope.id !== "lab")
    : HUMAN_FIRST_HFR20_SCOPES;

  return (
    <nav
      className={cn(
        "continuity-scope-nav continuity-scope-nav--pb8v1",
        "flex flex-wrap gap-2 border-b border-black/5 pb-2 dark:border-white/5",
      )}
      data-testid="continuity-scope-nav"
      data-obscur-visual={`${HUMAN_FIRST_HFR20_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-hide-lab={props.hideLab === true ? "true" : "false"}
      aria-label="Continuity scopes"
    >
      {scopes.map((scope) => {
        const active = props.active === scope.id;
        const count =
          scope.id === "devices" && typeof props.deviceCount === "number"
            ? props.deviceCount
            : null;
        return (
          <button
            key={scope.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={cn(
              "continuity-scope-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors",
              active
                ? "continuity-scope-chip-active bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
            )}
            data-testid={`continuity-scope-${scope.id}`}
            data-active={active ? "true" : "false"}
            disabled={props.disabled}
            onClick={() => props.onChange(scope.id)}
          >
            {scope.label}
            {count !== null ? (
              <span className="continuity-scope-count text-xs opacity-80">{count}</span>
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}
