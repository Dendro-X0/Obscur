/**
 * U7 — presentational presence / last-seen label.
 * Props only · ≠ Soft L3 invent · ≠ presence sync Pass · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";

export type PresenceLabelTone =
  | "online"
  | "recent"
  | "away"
  | "offline"
  | "unknown";

export type PresenceLabelSurfaceProps = Readonly<{
  label: string;
  tone?: PresenceLabelTone;
  className?: string;
}>;

export function PresenceLabelSurface(props: PresenceLabelSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const tone = props.tone ?? "unknown";
  return (
    <span
      className={cn("pt-presence-label", "presence-label-surface", "muted", props.className)}
      data-testid="presence-label"
      data-u7-donor="true"
      data-tone={tone}
      aria-label={label}
    >
      {label}
    </span>
  );
}
