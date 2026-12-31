/**
 * FFW3 — docked Vault preview pane (cloud-storage detail column).
 * Ports-backed object URL · Expand opens modal VaultPreviewDoor · ≠ AV Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { FILES_FACES_WAVE2_STAMP } from "../files-faces-wave2";
import { FILES_FACES_WAVE3_STAMP } from "../files-faces-wave3";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { MediaPlayerChrome } from "./MediaPlayerChrome";
import { classifyVaultMediaKind, type VaultMediaKind } from "./vault-media-kind";

export type VaultPreviewPaneProps = Readonly<{
  open: boolean;
  src: string | null;
  fileName: string;
  mimeType?: string | null;
  metaLine?: string;
  statusLine?: string | null;
  onClose: () => void;
  onExpand?: () => void;
  onExport?: () => void;
  onRemove?: () => void;
  onPlayerStatus?: (message: string) => void;
}>;

export function VaultPreviewPane(props: VaultPreviewPaneProps) {
  const kind: VaultMediaKind = classifyVaultMediaKind(props.mimeType);

  if (!props.open) {
    return (
      <aside
        className={`vault-preview-pane vault-preview-pane--ffw3 vault-preview-pane--empty vault-preview-pane--${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-testid="vault-preview-pane"
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
        data-files-faces={FILES_FACES_WAVE3_STAMP}
        aria-label="File preview"
      >
        <p className="muted" data-testid="vault-preview-pane-empty">
          Select a file to preview · sandboxed quarantine · AV Pass not claimed
        </p>
      </aside>
    );
  }

  return (
    <aside
      className={`vault-preview-pane vault-preview-pane--ffw3 vault-preview-pane--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="vault-preview-pane"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      data-files-faces={`${FILES_FACES_WAVE3_STAMP} ${FILES_FACES_WAVE2_STAMP}`}
      data-kind={kind}
      aria-label={`Preview ${props.fileName}`}
    >
      <header className="vault-preview-pane-header">
        <div className="vault-preview-pane-title-block">
          <h3 data-testid="vault-preview-pane-title">{props.fileName}</h3>
          <p className="muted" data-testid="vault-preview-pane-meta">
            {props.metaLine ?? `Local sandbox · ${kind} · AV Pass not claimed`}
          </p>
        </div>
        <div className="vault-preview-pane-header-actions">
          {props.onExpand && props.src ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="vault-preview-pane-expand"
              onClick={props.onExpand}
            >
              Expand
            </Button>
          ) : null}
          <Button
            type="button"
            size="sm"
            variant="ghost"
            data-testid="vault-preview-pane-close"
            onClick={props.onClose}
          >
            ✕
          </Button>
        </div>
      </header>

      <div className="vault-preview-pane-stage" data-testid="vault-preview-pane-stage">
        {!props.src ? (
          <p className="muted">Preview unavailable for this item.</p>
        ) : null}
        {props.src && kind === "image" ? (
          <img
            src={props.src}
            alt={props.fileName}
            className="vault-preview-pane-image"
            data-testid="vault-preview-pane-image"
          />
        ) : null}
        {props.src && kind === "video" ? (
          <div className="vault-preview-pane-player" data-testid="vault-preview-pane-video">
            <MediaPlayerChrome kind="video" src={props.src} onStatus={props.onPlayerStatus} />
          </div>
        ) : null}
        {props.src && kind === "audio" ? (
          <div className="vault-preview-pane-audio" data-testid="vault-preview-pane-audio">
            <MediaPlayerChrome
              kind="audio"
              src={props.src}
              fileName={props.fileName}
              onStatus={props.onPlayerStatus}
            />
          </div>
        ) : null}
        {props.src && kind === "other" ? (
          <div className="vault-preview-pane-other" data-testid="vault-preview-pane-other">
            <p>Preview stage for this type stays export-only · AV Pass not claimed.</p>
            <a href={props.src} download={props.fileName} data-testid="vault-preview-pane-other-link">
              Open sandboxed bytes
            </a>
          </div>
        ) : null}
      </div>

      <footer className="vault-preview-pane-actions" data-testid="vault-preview-pane-actions">
        {props.onExport ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="vault-preview-pane-export"
            onClick={props.onExport}
          >
            Export
          </Button>
        ) : null}
        {props.onRemove ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="vault-preview-pane-remove"
            onClick={props.onRemove}
          >
            Discard
          </Button>
        ) : null}
      </footer>
      {props.statusLine ? (
        <p className="muted" data-testid="vault-preview-pane-status" role="status">
          {props.statusLine}
        </p>
      ) : null}
      <p className="muted vault-preview-pane-honesty" data-testid="vault-preview-pane-honesty">
        Docked preview · Expand opens full stage · Soft L3 invent not claimed
      </p>
    </aside>
  );
}
