/**
 * U9 / CPT1 / PB8V1 — presentational pending-attachment tile (beta.7 densify).
 * Props only · ≠ Soft L3 invent · ≠ media upload Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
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
  /** CPT1 — optional calm progress 0–100 while flush/attach runs · ≠ upload Pass. */
  progressPercent?: number | null;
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
  const progressRaw = typeof props.progressPercent === "number"
    ? props.progressPercent
    : null;
  const progressIndeterminate = progressRaw !== null && progressRaw < 0;
  const progress = progressRaw !== null && !progressIndeterminate
    ? Math.max(0, Math.min(100, progressRaw))
    : null;

  return (
    <div
      className={cn(
        "pt-composer-pending-tile composer-pending-attachment-tile-surface composer-pending-attachment-tile-surface--pb8v1",
        "w-20 shrink-0",
      )}
      data-testid="composer-pending-attachment-tile"
      data-u9-donor="true"
      data-obscur-visual={`cpt1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-kind={kind}
      data-attachment-id={props.id}
      data-busy={disabled ? "true" : "false"}
    >
      <div
        className={cn(
          "pt-composer-pending-tile-stage relative overflow-hidden rounded-2xl border border-border/60 bg-muted/40",
          disabled && "pt-composer-pending-tile-stage--busy opacity-70",
        )}
      >
        <span
          className="pt-composer-pending-tile-kind absolute left-1 top-1 z-[1] rounded-full bg-black/55 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white"
          data-testid="composer-pending-attachment-kind"
          data-kind={kind}
        >
          {kindLabel(kind)}
        </span>
        {kind === "image" ? (
          <img
            src={props.previewUrl}
            alt={props.fileName}
            className="pt-composer-pending-tile-media h-20 w-full object-cover"
          />
        ) : kind === "video" ? (
          <video
            src={props.previewUrl}
            className="pt-composer-pending-tile-media h-20 w-full object-cover"
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <div className="pt-composer-pending-tile-fallback flex h-20 items-center justify-center text-[10px] font-bold text-muted-foreground">
            <span>{kindLabel(kind)}</span>
          </div>
        )}
        {progressIndeterminate || progress !== null ? (
          <div
            className={
              progressIndeterminate
                ? "pt-composer-pending-tile-progress pt-composer-pending-tile-progress--indeterminate"
                : "pt-composer-pending-tile-progress"
            }
            data-testid="composer-pending-attachment-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress ?? undefined}
            aria-label="Attachment progress"
          >
            <span
              className="pt-composer-pending-tile-progress-bar"
              style={progress !== null ? { width: `${progress}%` } : undefined}
            />
          </div>
        ) : null}
        <div className="pt-composer-pending-tile-actions absolute bottom-1 right-1">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="pt-composer-pending-tile-remove h-6 rounded-full px-2 text-[9px]"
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
        className="pt-composer-pending-tile-name mt-1 truncate text-[10px] text-muted-foreground"
        title={props.fileName}
        data-testid="composer-pending-attachment-name"
      >
        {props.fileName}
      </div>
    </div>
  );
}
