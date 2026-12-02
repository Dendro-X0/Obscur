/**
 * C1 — presentational jump-to-latest chip.
 * Props only · ≠ Soft L3 invent · ≠ scroll sync Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";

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
      className="pt-jump-latest-chip jump-to-latest-surface"
      data-testid="jump-to-latest-chip"
      data-c1-donor="true"
    >
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="jump-to-latest-chip-button"
        disabled={disabled}
        onClick={props.onJump}
      >
        {label}
      </Button>
    </div>
  );
}
