/**
 * PD6 / RF2 / HFR3 / HFR14 / PB8V1 — stranger Continuity door product header.
 * Human restore/export story · Continuity Pass laundry demoted · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR14_CONTINUITY_HONESTY } from "../human-first-remaster-hfr14";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ContinuityProductHeaderProps = Readonly<{
  title?: string;
  honesty?: string;
}>;

export function ContinuityProductHeader(props: ContinuityProductHeaderProps) {
  const { t } = useRemasterI18n();
  void HUMAN_FIRST_HFR14_CONTINUITY_HONESTY;
  const title = props.title ?? t("continuity.title");
  const honesty = props.honesty ?? t("continuity.honesty");
  return (
    <header
      className={cn("continuity-product-header continuity-product-header--pb8v1", "mb-2")}
      data-testid="continuity-product-header"
      data-obscur-visual={`hfr3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <h2
        className="text-2xl font-bold tracking-tight"
        data-testid="continuity-product-header-title"
      >
        {title}
      </h2>
      <p
        className="muted mt-1 max-w-xl text-sm text-muted-foreground"
        data-testid="continuity-product-header-honesty"
      >
        {honesty}
      </p>
    </header>
  );
}
