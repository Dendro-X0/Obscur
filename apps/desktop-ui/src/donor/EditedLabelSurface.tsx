/**
 * U10 / PB8V1 — presentational edited-message indicator.
 * Props only · ≠ Soft L3 invent · ≠ edit sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type EditedLabelSurfaceProps = Readonly<{
  label: string;
}>;

export function EditedLabelSurface(props: EditedLabelSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <span
      className={cn(
        "pt-edited-label edited-label-surface edited-label-surface--pb8v1",
        "text-[9px] font-bold uppercase tracking-widest text-muted-foreground",
      )}
      data-testid="edited-label"
      data-u10-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      aria-label={label}
    >
      {label}
    </span>
  );
}
