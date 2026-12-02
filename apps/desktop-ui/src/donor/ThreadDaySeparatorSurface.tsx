/**
 * C1 — presentational thread day separator.
 * Props only · ≠ Soft L3 invent · ≠ clock sync Pass · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";

export type ThreadDaySeparatorSurfaceProps = Readonly<{
  label: string;
  sticky?: boolean;
}>;

export function ThreadDaySeparatorSurface(props: ThreadDaySeparatorSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const sticky = props.sticky === true;
  return (
    <div
      className={cn(
        "pt-thread-day-separator thread-day-separator-surface",
        sticky ? "pt-thread-day-separator-sticky" : null,
      )}
      data-testid="thread-day-separator"
      data-c1-donor="true"
      data-sticky={sticky ? "true" : "false"}
      role="separator"
      aria-label={label}
    >
      <span className="pt-thread-day-separator-label muted">{label}</span>
    </div>
  );
}
