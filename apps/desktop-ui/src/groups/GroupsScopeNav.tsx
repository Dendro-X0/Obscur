/**
 * HFR19 / GVD2 / PB8V1 — Groups scope nav (Rooms / Unread / Pinned / Archived).
 * Denser Trust-family tabs · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import {
  HUMAN_FIRST_HFR19_SCOPES,
  HUMAN_FIRST_HFR19_STAMP,
  type GroupsScopeId,
} from "../human-first-remaster-hfr19";
import { GROUPS_VISUAL_DONOR_WAVE2_STAMP } from "../groups-visual-donor-wave2";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type GroupsScopeNavProps = Readonly<{
  active: GroupsScopeId;
  counts: Readonly<Record<GroupsScopeId, number>>;
  onChange: (scope: GroupsScopeId) => void;
  disabled?: boolean;
}>;

export function GroupsScopeNav(props: GroupsScopeNavProps) {
  const { t } = useRemasterI18n();
  return (
    <nav
      className="groups-scope-nav groups-scope-nav--gvd2 groups-scope-nav--pb8v1 flex flex-wrap gap-2 border-b border-black/5 pb-2 dark:border-white/5"
      data-testid="groups-scope-nav"
      data-obscur-visual={`${HUMAN_FIRST_HFR19_STAMP} ${GROUPS_VISUAL_DONOR_WAVE2_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-groups-visual-donor="wave2"
      aria-label={t("groups.scope.aria")}
    >
      {HUMAN_FIRST_HFR19_SCOPES.map((scope) => {
        const active = props.active === scope.id;
        return (
          <button
            key={scope.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={cn(
              "groups-scope-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors",
              active
                ? "groups-scope-chip-active bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
            )}
            data-testid={`groups-scope-${scope.id}`}
            data-active={active ? "true" : "false"}
            disabled={props.disabled}
            onClick={() => props.onChange(scope.id)}
          >
            {t(`groups.scope.${scope.id}`)}
            <span className="groups-scope-count text-xs opacity-80">{props.counts[scope.id]}</span>
          </button>
        );
      })}
    </nav>
  );
}
