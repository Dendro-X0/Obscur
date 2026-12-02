/**
 * U9 — presentational pending-attachments strip.
 * Props only · ≠ Soft L3 invent · ≠ media upload Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";
import { ComposerPendingAttachmentTileSurface } from "./ComposerPendingAttachmentTileSurface";

export type ComposerPendingAttachmentItem = Readonly<{
  id: string;
  fileName: string;
  mimeType: string;
  previewUrl: string;
}>;

export type ComposerPendingAttachmentsSurfaceProps = Readonly<{
  items: ReadonlyArray<ComposerPendingAttachmentItem>;
  onRemove: (id: string) => void;
  onAttachMore?: () => void;
  onFlush?: () => void | Promise<void>;
  disabled?: boolean;
  busy?: boolean;
}>;

export function ComposerPendingAttachmentsSurface(
  props: ComposerPendingAttachmentsSurfaceProps,
) {
  if (props.items.length === 0) {
    return null;
  }
  const disabled = props.disabled === true || props.busy === true;
  const count = props.items.length;

  return (
    <div
      className="pt-composer-pending-strip composer-pending-attachments-surface mb-2"
      data-testid="composer-pending-attachments-strip"
      data-u9-donor="true"
      data-count={String(count)}
    >
      <div className="flex gap-3 overflow-x-auto pb-1">
        {props.items.map((item) => (
          <ComposerPendingAttachmentTileSurface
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
