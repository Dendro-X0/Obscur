/**
 * PD3 / HFR14 / HFR24 / PB8V1 — stranger Groups door product header.
 * Human copy · invent laundry retired · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR14_GROUPS_HONESTY } from "../human-first-remaster-hfr14";
import { HUMAN_FIRST_HFR24_STAMP } from "../human-first-remaster-hfr24";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type GroupsProductHeaderProps = Readonly<{
  title?: string;
  honesty?: string;
}>;

export function GroupsProductHeader(props: GroupsProductHeaderProps) {
  const { t } = useRemasterI18n();
  void HUMAN_FIRST_HFR14_GROUPS_HONESTY;
  const title = props.title ?? t("groups.title");
  const honesty = props.honesty ?? t("groups.honesty");
  return (
    <header
      className={cn("groups-product-header groups-product-header--pb8v1", "mb-2")}
      data-testid="groups-product-header"
      data-obscur-visual={`${HUMAN_FIRST_HFR24_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <h2
        className="text-2xl font-bold tracking-tight"
        data-testid="groups-product-header-title"
      >
        {title}
      </h2>
      <p
        className="muted mt-1 max-w-xl text-sm text-muted-foreground"
        data-testid="groups-product-header-honesty"
      >
        {honesty}
      </p>
    </header>
  );
}
