/**
 * SC3 / PB8V1 — Settings Calls history chrome (toolbar · search · list/empty).
 * Presentational slots · ports stay in SettingsDoor · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SettingsCallsHistorySurfaceProps = Readonly<{
  title: string;
  subtitle: string;
  toolbarSlot?: ReactNode;
  facetsSlot?: ReactNode;
  searchSlot?: ReactNode;
  countSlot?: ReactNode;
  listSlot?: ReactNode;
  emptySlot?: ReactNode;
  className?: string;
}>;

export function SettingsCallsHistorySurface(props: SettingsCallsHistorySurfaceProps) {
  return (
    <div
      className={cn(
        "settings-call-records settings-calls-history-surface settings-calls-history-surface--pb8v1",
        "rounded-[20px] border border-border/60 bg-card/45 p-4 backdrop-blur-xl",
        props.className,
      )}
      data-testid="settings-call-records"
      data-obscur-visual={`sc3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <header className="settings-calls-history-header mb-3">
        <h3
          className="text-base font-bold tracking-tight"
          data-testid="settings-call-history-title"
        >
          {props.title}
        </h3>
        <p
          className="continuity-door-sub mt-1 text-sm text-muted-foreground"
          data-testid="settings-call-history-sub"
        >
          {props.subtitle}
        </p>
      </header>
      {props.toolbarSlot ? (
        <div className="settings-calls-history-toolbar mb-2" data-testid="settings-calls-history-toolbar">
          {props.toolbarSlot}
        </div>
      ) : null}
      {props.facetsSlot ? (
        <div className="settings-calls-history-facets mb-2" data-testid="settings-calls-history-facets">
          {props.facetsSlot}
        </div>
      ) : null}
      {props.searchSlot ? (
        <div className="settings-calls-history-search mb-2" data-testid="settings-calls-history-search">
          {props.searchSlot}
        </div>
      ) : null}
      {props.countSlot}
      {props.listSlot}
      {props.emptySlot}
    </div>
  );
}
