/**
 * Universal remaster stage loading mark — centered, motion-led.
 * Replaces corner "Loading…" text · ports-only wait face · Pass invent false.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type RemasterStageLoadingProps = Readonly<{
  /** Accessible name (also used as optional visible label when `showLabel`). */
  label?: string;
  showLabel?: boolean;
  testId?: string;
  visual?: string;
  className?: string;
  /** Fill parent height and center (shell / door / panel hosts). */
  fill?: boolean;
}>;

export function RemasterStageLoading(props: RemasterStageLoadingProps) {
  const label = (props.label ?? "Loading").trim() || "Loading";
  const fill = props.fill !== false;

  return (
    <div
      className={cn(
        "remaster-stage-loading remaster-stage-loading--pb8v1",
        fill && "remaster-stage-loading--fill",
        props.className,
      )}
      data-testid={props.testId ?? "remaster-stage-loading"}
      data-obscur-visual={`${props.visual ?? "stage-loading"} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
    >
      <div className="remaster-stage-loading-mark" aria-hidden="true">
        <span className="remaster-stage-loading-orbit" />
        <span className="remaster-stage-loading-core" />
      </div>
      {props.showLabel ? (
        <p className="remaster-stage-loading-label muted">{label}</p>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </div>
  );
}
