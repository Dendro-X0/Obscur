/**
 * U22 / U95 — presentational composer transport / relay status cue.
 * ≠ Soft L3 invent · ≠ Tor Verified · ≠ live mesh Pass.
 * U95 L-BATCH transport-status cues · ≠ live mesh Pass.
 */

import { cn } from "@dweb/ui-kit/cn";
import { ComposerTransportDetailCueView } from "./ComposerTransportDetailCueView";
import { ComposerTransportLabelCueView } from "./ComposerTransportLabelCueView";
import { ComposerTransportOnlineCueView } from "./ComposerTransportOnlineCueView";
import { ComposerTransportPresentCueView } from "./ComposerTransportPresentCueView";
import { ComposerTransportToneCueView } from "./ComposerTransportToneCueView";
import type { ComposerTransportStatusTone } from "./format-composer-relay-status-label";
import { formatComposerTransportDetailCueLabel } from "./format-composer-transport-detail-cue-label";
import { formatComposerTransportLabelCueLabel } from "./format-composer-transport-label-cue-label";
import { formatComposerTransportOnlineCueLabel } from "./format-composer-transport-online-cue-label";
import { formatComposerTransportPresentCueLabel } from "./format-composer-transport-present-cue-label";
import { formatComposerTransportToneCueLabel } from "./format-composer-transport-tone-cue-label";

export type ComposerTransportStatusCueProps = Readonly<{
  label: string;
  tone?: ComposerTransportStatusTone;
  detail?: string | null;
}>;

export function ComposerTransportStatusCue(props: ComposerTransportStatusCueProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const tone = props.tone ?? "unknown";
  const detail = props.detail?.trim() || undefined;

  return (
    <>
      <ComposerTransportPresentCueView
        label={formatComposerTransportPresentCueLabel(label)}
      />
      <ComposerTransportLabelCueView
        label={formatComposerTransportLabelCueLabel(label)}
      />
      <ComposerTransportToneCueView
        label={formatComposerTransportToneCueLabel(tone)}
      />
      <ComposerTransportDetailCueView
        label={formatComposerTransportDetailCueLabel(detail)}
      />
      <ComposerTransportOnlineCueView
        label={formatComposerTransportOnlineCueLabel(tone)}
      />
      <span
        className="pt-composer-transport-status inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
        data-testid="composer-transport-status"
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
    </>
  );
}
