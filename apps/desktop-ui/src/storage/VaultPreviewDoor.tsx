/**
 * FFW1/FFW2 / VPL1 — Vault focused preview door (donor densify from vault-media-grid).
 * Stage + zoom/pan · bottom action toolbar · MediaPlayerChrome · ≠ PiP Pass · ≠ AV Pass.
 */

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { createPortal } from "react-dom";
import { Button } from "@dweb/ui-kit/button";
import {
  IconMinus,
  IconPlus,
  IconRotate,
  IconX,
} from "../donor/beta7-media-icons";
import { FILES_FACES_WAVE1_STAMP } from "../files-faces-wave1";
import { FILES_FACES_WAVE2_STAMP } from "../files-faces-wave2";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { MediaPlayerChrome } from "./MediaPlayerChrome";
import { classifyVaultMediaKind, type VaultMediaKind } from "./vault-media-kind";

export type VaultPreviewDoorProps = Readonly<{
  open: boolean;
  src: string;
  fileName: string;
  mimeType?: string | null;
  metaLine?: string;
  onClose: () => void;
  onExport?: () => void;
  onRemove?: () => void;
  onFavorite?: () => void;
  onCopySource?: () => void;
  onOpenSourceChat?: () => void;
  onOpenVaultFolder?: () => void;
  onSaveToVault?: () => void;
  onPlayerStatus?: (message: string) => void;
}>;

const kindLabel = (kind: VaultMediaKind): string => {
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

export function VaultPreviewDoor(props: VaultPreviewDoorProps) {
  const [zoom, setZoom] = useState(100);
  const [pan, setPan] = useState<Readonly<{ x: number; y: number }>>({ x: 0, y: 0 });
  const [showZoomHint, setShowZoomHint] = useState(true);
  const dragRef = useRef<Readonly<{
    pointerId: number;
    originX: number;
    originY: number;
    startX: number;
    startY: number;
  }> | null>(null);
  const kind: VaultMediaKind = classifyVaultMediaKind(props.mimeType);

  useEffect(() => {
    if (!props.open) {
      return;
    }
    setZoom(100);
    setPan({ x: 0, y: 0 });
    setShowZoomHint(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        props.onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [props.open, props.onClose]);

  if (!props.open) {
    return null;
  }

  const applyZoom = (next: number) => {
    const clamped = Math.max(50, Math.min(400, next));
    setZoom(clamped);
    if (clamped <= 100) {
      setPan({ x: 0, y: 0 });
    }
    setShowZoomHint(false);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (kind !== "image" || zoom <= 100) {
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      originX: event.clientX,
      originY: event.clientY,
      startX: pan.x,
      startY: pan.y,
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }
    setPan({
      x: drag.startX + (event.clientX - drag.originX),
      y: drag.startY + (event.clientY - drag.originY),
    });
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (kind !== "image") {
      return;
    }
    event.preventDefault();
    const delta = event.deltaY > 0 ? -15 : 15;
    applyZoom(zoom + delta);
  };

  const metaLine = props.metaLine
    ?? "Locally Synchronized · Chat source";

  const hasToolbarActions = Boolean(
    props.onOpenSourceChat
    || props.onExport
    || props.onOpenVaultFolder
    || props.onCopySource
    || props.onFavorite
    || props.onRemove
    || props.onSaveToVault,
  );

  const overlay = (
    <div
      className={`vault-preview-overlay vault-preview-overlay--focused vault-preview-overlay--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="vault-preview-title"
      data-testid="vault-preview"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`vpl1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-files-faces={`${FILES_FACES_WAVE1_STAMP} ${FILES_FACES_WAVE2_STAMP} vpl1`}
      data-focused="true"
      onClick={props.onClose}
    >
      <div
        className={`vault-preview-panel vault-preview-panel--focused vault-preview--ffw1 vault-preview--ffw2 vault-preview--vpl1 vault-preview-panel--${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-testid="vault-preview-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="vault-preview-header vault-preview-header--focused">
          <div className="vault-preview-title-block">
            <div className="vault-preview-title-row">
              <span className="vault-preview-pulse" aria-hidden />
              <h3 id="vault-preview-title" data-testid="vault-preview-title">
                {props.fileName}
              </h3>
              <span
                className="vault-preview-kind-pill"
                data-testid="vault-preview-kind"
                data-kind={kind}
              >
                {kindLabel(kind)}
              </span>
            </div>
            <p className="vault-preview-meta" data-testid="vault-preview-meta">
              {metaLine}
            </p>
          </div>
          {/* Donor fullscreen — close orb only; zoom lives on the stage chip. */}
          <button
            type="button"
            className="vault-preview-close-orb"
            data-testid="vault-preview-close"
            aria-label="Close"
            onClick={props.onClose}
          >
            <IconX size={18} />
          </button>
        </header>

        <div
          className="vault-preview-stage vault-preview-stage--focused"
          data-testid="vault-preview-stage"
          data-kind={kind}
          data-zoomed={kind === "image" && zoom > 100 ? "true" : "false"}
          data-layout={kind === "video" ? "desktop" : undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onWheel={onWheel}
        >
          {kind === "image" ? (
            <img
              src={props.src}
              alt={props.fileName}
              className="vault-preview-image"
              data-testid="vault-preview-image"
              draggable={false}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom / 100})`,
              }}
            />
          ) : null}
          {kind === "video" ? (
            <div className="vault-preview-player" data-testid="vault-preview-video">
              <MediaPlayerChrome
                kind="video"
                src={props.src}
                onStatus={props.onPlayerStatus}
              />
            </div>
          ) : null}
          {kind === "audio" ? (
            <div className="vault-preview-audio" data-testid="vault-preview-audio">
              <MediaPlayerChrome
                kind="audio"
                src={props.src}
                fileName={props.fileName}
                onStatus={props.onPlayerStatus}
              />
            </div>
          ) : null}
          {kind === "other" ? (
            <div className="vault-preview-other" data-testid="vault-preview-other">
              <p>Preview stage for this type stays export-only · AV Pass not claimed.</p>
              <a href={props.src} download={props.fileName} data-testid="vault-preview-other-link">
                Open sandboxed bytes
              </a>
            </div>
          ) : null}

          {kind === "image" && showZoomHint ? (
            <p className="vault-preview-zoom-hint" data-testid="vault-preview-zoom-hint">
              Scroll to zoom · Drag within frame
            </p>
          ) : null}

          {/* Donor fullscreen — zoom chip on the stage (lightbox toolbar cue). */}
          {kind === "image" ? (
            <div
              className="vault-preview-zoom-chip vault-preview-lightbox-toolbar"
              data-testid="vault-preview-lightbox-toolbar"
            >
              <button
                type="button"
                className="media-viewer-control"
                data-testid="vault-preview-zoom-out"
                aria-label="Zoom out"
                onClick={() => applyZoom(zoom - 25)}
              >
                <IconMinus size={14} />
              </button>
              <span
                className="vault-preview-zoom-inline"
                data-testid="vault-preview-zoom-value"
              >
                {zoom}%
              </span>
              <button
                type="button"
                className="media-viewer-control"
                data-testid="vault-preview-zoom-in"
                aria-label="Zoom in"
                onClick={() => applyZoom(zoom + 25)}
              >
                <IconPlus size={14} />
              </button>
              <span className="vault-preview-zoom-divider" aria-hidden />
              <button
                type="button"
                className="media-viewer-control media-viewer-control--wide"
                data-testid="vault-preview-zoom-reset"
                aria-label="Reset zoom"
                onClick={() => {
                  applyZoom(100);
                  setShowZoomHint(true);
                }}
              >
                <IconRotate size={14} />
                Reset
              </button>
            </div>
          ) : null}
        </div>

        {/* Donor cue — action pill directly beneath the preview stage. */}
        {hasToolbarActions ? (
          <footer
            className="vault-preview-actions vault-preview-actions--focused"
            data-testid="vault-preview-actions"
          >
            {props.onOpenSourceChat ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="vault-preview-open-source-chat"
                onClick={props.onOpenSourceChat}
              >
                Open source chat
              </Button>
            ) : null}
            {props.onExport ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="vault-preview-export"
                onClick={props.onExport}
              >
                Export decrypted copy…
              </Button>
            ) : null}
            {props.onSaveToVault ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="vault-preview-save-vault"
                onClick={props.onSaveToVault}
              >
                Save to Vault
              </Button>
            ) : null}
            {props.onOpenVaultFolder ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="vault-preview-open-vault-folder"
                onClick={props.onOpenVaultFolder}
              >
                Open vault folder
              </Button>
            ) : null}
            {props.onCopySource ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="vault-preview-copy-source"
                onClick={props.onCopySource}
              >
                Source URL
              </Button>
            ) : null}
            {props.onFavorite ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="vault-preview-favorite"
                onClick={props.onFavorite}
              >
                Favorite
              </Button>
            ) : null}
            {props.onRemove ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="vault-preview-action--danger"
                data-testid="vault-preview-remove"
                onClick={props.onRemove}
              >
                Remove from vault
              </Button>
            ) : null}
          </footer>
        ) : null}
        <p className="sr-only vault-preview-honesty" data-testid="vault-preview-honesty">
          Local preview · PiP Pass not claimed · Soft L3 invent not claimed · AV Pass not claimed
        </p>
      </div>
    </div>
  );

  // Escape shell / titlebar containing blocks so the scrim covers the full window.
  if (typeof document === "undefined") {
    return overlay;
  }
  return createPortal(overlay, document.body);
}
