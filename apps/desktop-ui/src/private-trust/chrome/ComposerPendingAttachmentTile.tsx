/**
 * U21 / U94 / CPT1 — presentational pending-attachment tile (props-driven).
 * ≠ Soft L3 invent · ≠ voice_note invent · ≠ Tor Verified · ≠ media upload Pass.
 * U94 L-BATCH pending-tile cues · ≠ media upload Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import {
  classifyComposerPendingAttachmentKind,
  type ComposerPendingAttachmentKind,
} from "./classify-composer-pending-attachment-kind";
import { ComposerPendingTileDisabledCueView } from "./ComposerPendingTileDisabledCueView";
import { ComposerPendingTileNameCueView } from "./ComposerPendingTileNameCueView";
import { ComposerPendingTilePresentCueView } from "./ComposerPendingTilePresentCueView";
import { ComposerPendingTilePreviewCueView } from "./ComposerPendingTilePreviewCueView";
import { ComposerPendingTileRemoveCueView } from "./ComposerPendingTileRemoveCueView";
import { formatComposerPendingTileDisabledCueLabel } from "./format-composer-pending-tile-disabled-cue-label";
import { formatComposerPendingTileNameCueLabel } from "./format-composer-pending-tile-name-cue-label";
import { formatComposerPendingTilePresentCueLabel } from "./format-composer-pending-tile-present-cue-label";
import { formatComposerPendingTilePreviewCueLabel } from "./format-composer-pending-tile-preview-cue-label";
import { formatComposerPendingTileRemoveCueLabel } from "./format-composer-pending-tile-remove-cue-label";

export type ComposerPendingAttachmentTileProps = Readonly<{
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

export function ComposerPendingAttachmentTile(props: ComposerPendingAttachmentTileProps) {
  const kind = classifyComposerPendingAttachmentKind({
    mimeType: props.mimeType,
    fileName: props.fileName,
  });
  const disabled = props.disabled === true;

  return (
    <div
      className="pt-composer-pending-tile relative shrink-0 w-28"
      data-testid="composer-pending-attachment-tile"
      data-obscur-visual="cpt1"
      data-kind={kind}
      data-attachment-id={props.id}
    >
      <ComposerPendingTilePresentCueView
        label={formatComposerPendingTilePresentCueLabel(props.id)}
      />
      <ComposerPendingTileNameCueView
        label={formatComposerPendingTileNameCueLabel(props.fileName)}
      />
      <ComposerPendingTilePreviewCueView
        label={formatComposerPendingTilePreviewCueLabel(props.previewUrl)}
      />
      <ComposerPendingTileRemoveCueView
        label={formatComposerPendingTileRemoveCueLabel(
          typeof props.onRemove === "function",
        )}
      />
      <ComposerPendingTileDisabledCueView
        label={formatComposerPendingTileDisabledCueLabel(disabled)}
      />
      <div
        className={cn(
          "pt-composer-pending-tile-stage",
          disabled && "pt-composer-pending-tile-stage--busy",
        )}
      >
        <span
          className="pt-composer-pending-tile-kind"
          data-testid="composer-pending-attachment-kind"
          data-kind={kind}
        >
          {kindLabel(kind)}
        </span>
        {kind === "image" ? (
          <img
            src={props.previewUrl}
            alt={props.fileName}
            className="pt-composer-pending-tile-media"
          />
        ) : kind === "video" ? (
          <video
            src={props.previewUrl}
            className="pt-composer-pending-tile-media"
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <div className="pt-composer-pending-tile-fallback">
            <span>{kindLabel(kind)}</span>
          </div>
        )}
        <div className="pt-composer-pending-tile-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="pt-composer-pending-tile-remove"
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
        className="pt-composer-pending-tile-name"
        title={props.fileName}
        data-testid="composer-pending-attachment-name"
      >
        {props.fileName}
      </div>
    </div>
  );
}
