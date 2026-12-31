/**
 * U21 / U85 — presentational pending-attachments strip.
 * ≠ Soft L3 invent · ≠ Tor Verified · ≠ media upload Pass · ≠ voice_note invent.
 * U85 L-BATCH pending cues · ≠ media upload Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { ComposerPendingAddMoreCueView } from "./ComposerPendingAddMoreCueView";
import { ComposerPendingAttachmentTile } from "./ComposerPendingAttachmentTile";
import { ComposerPendingBusyCueView } from "./ComposerPendingBusyCueView";
import { ComposerPendingCountCueView } from "./ComposerPendingCountCueView";
import { ComposerPendingFlushCueView } from "./ComposerPendingFlushCueView";
import { ComposerPendingPresentCueView } from "./ComposerPendingPresentCueView";
import { formatComposerPendingAddMoreCueLabel } from "./format-composer-pending-add-more-cue-label";
import { formatComposerPendingBusyCueLabel } from "./format-composer-pending-busy-cue-label";
import { formatComposerPendingCountCueLabel } from "./format-composer-pending-count-cue-label";
import { formatComposerPendingFlushCueLabel } from "./format-composer-pending-flush-cue-label";
import { formatComposerPendingPresentCueLabel } from "./format-composer-pending-present-cue-label";

export type ComposerPendingAttachmentItem = Readonly<{
  id: string;
  fileName: string;
  mimeType: string;
  previewUrl: string;
}>;

export type ComposerPendingAttachmentsStripProps = Readonly<{
  items: ReadonlyArray<ComposerPendingAttachmentItem>;
  onRemove: (id: string) => void;
  onAttachMore?: () => void;
  onFlush?: () => void | Promise<void>;
  disabled?: boolean;
  busy?: boolean;
}>;

export function ComposerPendingAttachmentsStrip(props: ComposerPendingAttachmentsStripProps) {
  if (props.items.length === 0) {
    return null;
  }
  const disabled = props.disabled === true || props.busy === true;
  const count = props.items.length;

  return (
    <div
      className="pt-composer-pending-strip mb-2"
      data-testid="composer-pending-attachments-strip"
      data-count={String(count)}
    >
      <ComposerPendingPresentCueView
        label={formatComposerPendingPresentCueLabel(true)}
      />
      <ComposerPendingCountCueView label={formatComposerPendingCountCueLabel(count)} />
      <ComposerPendingAddMoreCueView
        label={formatComposerPendingAddMoreCueLabel(Boolean(props.onAttachMore))}
      />
      <ComposerPendingFlushCueView
        label={formatComposerPendingFlushCueLabel(Boolean(props.onFlush))}
      />
      <ComposerPendingBusyCueView
        label={formatComposerPendingBusyCueLabel(props.busy === true || props.disabled === true)}
      />
      <div className="flex gap-3 overflow-x-auto pb-1">
        {props.items.map((item) => (
          <ComposerPendingAttachmentTile
            key={item.id}
            id={item.id}
            fileName={item.fileName}
            mimeType={item.mimeType}
            previewUrl={item.previewUrl}
            onRemove={props.onRemove}
            disabled={disabled}
          />
        ))}
        {props.onAttachMore ? (
          <button
            type="button"
            className="pt-composer-pending-add-more flex aspect-square w-28 shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-black/15 text-[10px] font-semibold uppercase tracking-wide text-zinc-500 hover:border-zinc-400 hover:text-zinc-700 dark:border-white/15 dark:text-zinc-400 dark:hover:border-white/30 dark:hover:text-zinc-200"
            data-testid="composer-pending-attach-more"
            disabled={disabled}
            onClick={() => {
              props.onAttachMore?.();
            }}
          >
            Add more
          </button>
        ) : null}
      </div>
      {props.onFlush ? (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            disabled={disabled}
            data-testid="composer-pending-flush"
            onClick={() => {
              void props.onFlush?.();
            }}
          >
            {props.busy
              ? "Attaching…"
              : count === 1
                ? "Attach 1 file to quarantine"
                : `Attach ${count} files to quarantine`}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
