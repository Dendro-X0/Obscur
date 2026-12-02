/**
 * C2 — presentational jump-to-first-unread chip.
 * Props only · ≠ Soft L3 invent · ≠ unread sync Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";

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
      className="pt-jump-first-unread-chip jump-to-first-unread-surface"
      data-testid="jump-to-first-unread-chip"
      data-c2-donor="true"
    >
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="jump-to-first-unread-chip-button"
        disabled={disabled}
        onClick={props.onJump}
      >
        {label}
      </Button>
    </div>
  );
}
