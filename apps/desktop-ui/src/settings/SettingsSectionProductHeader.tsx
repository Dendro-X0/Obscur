/**
 * PD2 / HFR3 / PB8V1 — stranger Settings section product header.
 * Human section copy · no invent laundry · ≠ Pass invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SettingsSectionProductHeaderProps = Readonly<{
  title: string;
  honesty: string;
  testId: string;
}>;

export function SettingsSectionProductHeader(
  props: SettingsSectionProductHeaderProps,
) {
  return (
    <header
      className={cn("settings-section-product-header settings-section-product-header--pb8v1", "mb-3")}
      data-testid={props.testId}
      data-obscur-visual={`hfr3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <h3
        className="text-lg font-bold tracking-tight"
        data-testid={`${props.testId}-title`}
      >
        {props.title}
      </h3>
      <p
        className="muted mt-1 text-sm text-muted-foreground"
        data-testid={`${props.testId}-honesty`}
      >
        {props.honesty}
      </p>
    </header>
  );
}
