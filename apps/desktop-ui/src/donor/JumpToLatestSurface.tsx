/**
 * C1 / SJ1 / T13 / PB8V1 — presentational jump-to-latest chip (beta.7 FAB cue).
 * Props only · ≠ Soft L3 invent · ≠ scroll sync Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SEARCH_JUMP_POLISH_WAVE1_STAMP } from "../search-jump-polish-wave1";

export type JumpToLatestSurfaceProps = Readonly<{
  onJump: () => void;
  disabled?: boolean;
  label?: string;
}>;

export function JumpToLatestSurface(props: JumpToLatestSurfaceProps) {
  const label = (props.label ?? "Latest").trim() || "Latest";
  const disabled = props.disabled === true;
  return (
    <div
      className={cn(
        "pt-jump-latest-chip jump-to-latest-surface jump-to-latest-surface--pb8v1",
        `jump-to-latest-surface--${SEARCH_JUMP_POLISH_WAVE1_STAMP}`,
      )}
      data-testid="jump-to-latest-chip"
      data-c1-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${SEARCH_JUMP_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <Button
        type="button"
        size="sm"
        variant="outline"
        className="rounded-full border-border/70 bg-card/90 px-3 text-[11px] font-bold shadow-md backdrop-blur-md hover:bg-accent hover:text-accent-foreground"
        data-testid="jump-to-latest-chip-button"
        disabled={disabled}
        onClick={props.onJump}
      >
        {label}
      </Button>
    </div>
  );
}
