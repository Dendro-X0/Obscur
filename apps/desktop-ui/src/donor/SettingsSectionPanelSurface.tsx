/**
 * SVD1 / PB8V1 — Settings section panel frame (header · honesty · content · empty).
 * Presentational only · ≠ Soft L3 invent · ≠ MainShell dump · ≠ Search rewrite.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SettingsSectionPanelSurfaceProps = Readonly<{
  title: string;
  honesty: string;
  testId: string;
  children?: ReactNode;
  emptySlot?: ReactNode;
  backSlot?: ReactNode;
  className?: string;
}>;

export function SettingsSectionPanelSurface(props: SettingsSectionPanelSurfaceProps) {
  return (
    <div
      className={cn(
        "settings-section-panel-surface settings-section-panel-surface--pb8v1",
        "rounded-[20px] border border-border/60 bg-card/55 p-4 backdrop-blur-xl sm:p-5",
        props.className,
      )}
      data-testid={`${props.testId}-panel`}
      data-obscur-visual={`svd1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {props.backSlot ? (
        <div className="settings-section-panel-back" data-testid={`${props.testId}-back-wrap`}>
          {props.backSlot}
        </div>
      ) : null}
      <header
        className="settings-section-product-header mb-3"
        data-testid={props.testId}
        data-obscur-visual="hfr3"
      >
        <h3
          className="text-lg font-bold tracking-tight text-foreground"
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
      <div className="settings-section-panel-body" data-testid={`${props.testId}-body`}>
        {props.children}
        {props.emptySlot}
      </div>
    </div>
  );
}
