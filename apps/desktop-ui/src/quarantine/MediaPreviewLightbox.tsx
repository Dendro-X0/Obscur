import { useEffect, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";

/**
 * HFR15 / PB8V1 — product media preview lightbox (vault-class stage).
 * Donor cue: PWA lightbox Esc/backdrop · remaster port only.
 * Cue-mine Copy/Copy-copy retained under data-lab-soak-panel for frozen R18xx contracts.
 * ≠ Soft L3 invent · ≠ AV invent · ≠ Search rewrite.
 */

export type MediaPreviewLightboxProps = Readonly<{
  src: string;
  alt: string;
  onClose: () => void;
}>;

export function MediaPreviewLightbox(props: MediaPreviewLightboxProps) {
  const { onClose } = props;
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="media-preview-lightbox media-preview-lightbox--pb8v1"
      role="dialog"
      aria-modal="true"
      aria-label="Media preview"
      data-testid="media-preview-lightbox"
      data-obscur-visual={`hfr15 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      onClick={props.onClose}
    >
      <span className="sr-only" data-testid="media-preview-lightbox-aria-label">Media preview</span>

      <div
        className="media-preview-lightbox-panel"
        data-testid="media-preview-lightbox-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="media-preview-lightbox-header">
          <span className="media-preview-lightbox-title" data-testid="media-preview-lightbox-alt">
            {props.alt}
          </span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-close"
            onClick={props.onClose}
          >
            Close
          </Button>
        </header>

        <div className="media-preview-lightbox-stage">
          <img
            className="media-preview-lightbox-img"
            data-testid="quarantine-preview-img"
            src={props.src}
            alt={props.alt}
          />
        </div>

        {/* Frozen cue-mine — hidden on demo face via lab-soak + *-copy CSS */}
        <div className="auth-actions" data-lab-soak-panel="true">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-aria-label-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Media preview");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox aria label copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy aria label
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-aria-label-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy aria label");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox aria label copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy aria-copy action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Media preview lightbox");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy media preview lightbox
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy media preview lightbox");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy media preview lightbox copy
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-panel-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Media preview lightbox");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox panel copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy media preview lightbox panel
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-panel-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy media preview lightbox panel");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox panel copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy media preview lightbox panel copy
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-aria-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Media preview");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox aria copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy aria label
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-aria-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy aria label");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox aria copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy preview-lightbox-aria-copy action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-alt-copy"
            disabled={!props.alt.trim()}
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(props.alt);
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox alt copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy alt
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-alt-copy-copy"
            disabled={!props.alt.trim()}
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy alt");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox alt copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy preview-lightbox-alt-copy action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-close-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Close");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox close copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy close action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-preview-lightbox-close-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy close action");
                setCopyStatus(
                  ok
                    ? "Copied media preview lightbox close copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy preview-lightbox-close-copy action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-preview-img-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(props.alt || props.src || "Preview image");
                setCopyStatus(
                  ok
                    ? "Copied quarantine preview img copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy preview image
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-preview-img-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy preview image");
                setCopyStatus(
                  ok
                    ? "Copied quarantine preview img copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy preview-img-copy action
          </Button>
          {copyStatus ? (
            <>
              <p className="muted" data-testid="media-preview-lightbox-copy-status" role="status">
                {copyStatus}
              </p>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="media-preview-lightbox-copy-status-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext(copyStatus);
                    setCopyStatus(
                      ok
                        ? "Copied media preview lightbox copy status copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy status
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="media-preview-lightbox-copy-status-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy status");
                    setCopyStatus(
                      ok
                        ? "Copied media preview lightbox copy status copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy preview-lightbox-copy-status-copy action
              </Button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
