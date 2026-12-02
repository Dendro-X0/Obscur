/**
 * U9 — presentational pending-attachment tile.
 * Props only · ≠ Soft L3 invent · ≠ media upload Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import {
  classifyComposerPendingAttachmentKind,
  type ComposerPendingAttachmentKind,
} from "../private-trust/chrome/classify-composer-pending-attachment-kind";

export type ComposerPendingAttachmentTileSurfaceProps = Readonly<{
  id: string;
  fileName: string;
  mimeType: string;
  previewUrl: string;
  onRemove: (id: string) => void;
  disabled?: boolean;
}>;

const kindLabel = (kind: ComposerPendingAttachmentKind): string => {
  switch (kind) {
    case "image":
      return "Image";
    case "video":
      return "Video";
    case "audio":
      return "Audio";
    default:
      return "File";
  }
};

export function ComposerPendingAttachmentTileSurface(
  props: ComposerPendingAttachmentTileSurfaceProps,
) {
  const kind = classifyComposerPendingAttachmentKind({
    mimeType: props.mimeType,
    fileName: props.fileName,
  });
  const disabled = props.disabled === true;

  return (
    <div
      className="pt-composer-pending-tile composer-pending-attachment-tile-surface relative w-28 shrink-0"
      data-testid="composer-pending-attachment-tile"
      data-u9-donor="true"
      data-kind={kind}
      data-attachment-id={props.id}
    >
      <div
        className={cn(
          "relative aspect-square overflow-hidden rounded-xl border border-black/10 bg-zinc-100 dark:border-white/10 dark:bg-zinc-900",
        )}
      >
        {kind === "image" ? (
          <img
            src={props.previewUrl}
            alt={props.fileName}
            className="h-full w-full object-cover"
          />
        ) : kind === "video" ? (
          <video
            src={props.previewUrl}
            className="h-full w-full object-cover"
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 px-2 text-center text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            <span>{kindLabel(kind)}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 flex justify-end p-1">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-7 px-2 text-[10px]"
            data-testid="composer-pending-attachment-remove"
            disabled={disabled}
            onClick={() => {
              props.onRemove(props.id);
            }}
          >
            Remove
          </Button>
        </div>
      </div>
      <div
        className="mt-1 truncate px-0.5 text-[10px] text-zinc-500 dark:text-zinc-400"
        title={props.fileName}
        data-testid="composer-pending-attachment-name"
      >
        {props.fileName}
      </div>
    </div>
  );
}
