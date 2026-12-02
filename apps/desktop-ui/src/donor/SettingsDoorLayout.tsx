/**
 * U2 — settings door responsive layout (nav + panel).
 * Presentational shell only · section content stays SettingsDoor · ≠ Soft L3 invent.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";

export type SettingsDoorLayoutProps = Readonly<{
  children: ReactNode;
  compact?: boolean;
  className?: string;
}>;

export function SettingsDoorLayout(props: SettingsDoorLayoutProps) {
  return (
    <div
      className={cn(
        "settings-door-layout",
        props.compact ? "settings-door-layout-compact" : null,
        props.className,
      )}
      data-testid="settings-door-layout"
      data-obscur-visual="v4"
      data-compact={props.compact ? "true" : "false"}
      data-u2-donor="true"
    >
      {props.children}
    </div>
  );
}
