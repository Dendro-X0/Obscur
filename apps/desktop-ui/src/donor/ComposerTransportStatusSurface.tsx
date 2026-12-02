/**
 * C1 — presentational composer transport / relay status.
 * Props only · ≠ Soft L3 invent · ≠ live mesh Pass · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";
import type { ComposerTransportStatusTone } from "../private-trust/chrome/format-composer-relay-status-label";

export type ComposerTransportStatusSurfaceProps = Readonly<{
  label: string;
  tone?: ComposerTransportStatusTone;
  detail?: string | null;
}>;

export function ComposerTransportStatusSurface(
  props: ComposerTransportStatusSurfaceProps,
) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const tone = props.tone ?? "unknown";
  const detail = props.detail?.trim() || undefined;

  return (
    <span
      className="pt-composer-transport-status composer-transport-status-surface inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
      data-testid="composer-transport-status"
      data-c1-donor="true"
      data-tone={tone}
      title={detail}
    >
      <span
        className={cn(
          "pt-composer-transport-status-dot h-1.5 w-1.5 shrink-0 rounded-full",
          tone === "online" && "bg-emerald-500",
          tone === "offline" && "bg-rose-500",
          tone === "unknown" && "bg-zinc-400 dark:bg-zinc-500",
        )}
        data-testid="composer-transport-status-dot"
        aria-hidden
      />
      <span data-testid="composer-transport-status-label">{label}</span>
    </span>
  );
}
