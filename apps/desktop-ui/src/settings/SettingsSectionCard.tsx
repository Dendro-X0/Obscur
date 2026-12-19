/**
 * HFR23 / PB8V1 — stacked Settings section card (not card-in-card).
 * ≠ MainShell dump · ≠ Continuity Pass invent · ≠ Search rewrite.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR23_STAMP } from "../human-first-remaster-hfr23";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SettingsSectionCardProps = Readonly<{
  title?: string;
  titleTestId?: string;
  children: ReactNode;
  className?: string;
  testId?: string;
  /**
   * card — bordered wash (default).
   * flush — no chrome when parent stage panel is already the donor card.
   */
  surface?: "card" | "flush";
}>;

export function SettingsSectionCard(props: SettingsSectionCardProps) {
  const surface = props.surface ?? "card";
  return (
    <section
      className={cn(
        "settings-section-card settings-section-card--pb8v1",
        surface === "card"
          ? "rounded-[20px] border border-border/60 bg-card/55 backdrop-blur-xl"
          : "settings-section-card--flush rounded-none border-0 bg-transparent shadow-none backdrop-blur-none",
        props.className,
      )}
      data-testid={props.testId ?? "settings-section-card"}
      data-surface={surface}
      data-obscur-visual={`${HUMAN_FIRST_HFR23_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {props.title ? (
        <h4
          className="settings-section-card-title text-sm font-bold tracking-tight"
          data-testid={props.titleTestId ?? `${props.testId ?? "settings-section-card"}-title`}
        >
          {props.title}
        </h4>
      ) : null}
      <div className="settings-section-card-body">{props.children}</div>
    </section>
  );
}
