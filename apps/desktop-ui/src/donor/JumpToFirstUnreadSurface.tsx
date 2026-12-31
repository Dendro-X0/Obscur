/**
 * C2 / SJ1 / T13 / PB8V1 — presentational jump-to-first-unread chip.
 * Props only · ≠ Soft L3 invent · ≠ unread sync Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SEARCH_JUMP_POLISH_WAVE1_STAMP } from "../search-jump-polish-wave1";

export type JumpToFirstUnreadSurfaceProps = Readonly<{
  onJump: () => void;
  disabled?: boolean;
  label?: string;
}>;

export function JumpToFirstUnreadSurface(props: JumpToFirstUnreadSurfaceProps) {
  const label = (props.label ?? "Unread").trim() || "Unread";
  const disabled = props.disabled === true;
  return (
    <div
      className={cn(
        "pt-jump-first-unread-chip jump-to-first-unread-surface jump-to-first-unread-surface--pb8v1",
        `jump-to-first-unread-surface--${SEARCH_JUMP_POLISH_WAVE1_STAMP}`,
      )}
      data-testid="jump-to-first-unread-chip"
      data-c2-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${SEARCH_JUMP_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <Button
        type="button"
        size="sm"
        variant="outline"
        className="rounded-full border-border/70 bg-card/90 px-3 text-[11px] font-bold shadow-md backdrop-blur-md hover:bg-accent hover:text-accent-foreground"
        data-testid="jump-to-first-unread-chip-button"
        disabled={disabled}
        onClick={props.onJump}
      >
        {label}
      </Button>
    </div>
  );
}
