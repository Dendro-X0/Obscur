/**
 * HFR18 / FFW1 — Vault media grid tile (LOCAL · kind · overflow).
 * ≠ AV invent · ≠ Soft L3 invent · ≠ production DHT.
 */

import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { FILES_FACES_WAVE1_STAMP } from "../files-faces-wave1";
import { HUMAN_FIRST_HFR18_STAMP } from "../human-first-remaster-hfr18";
import type { QuarantineItem, QuarantinePorts } from "../quarantine/ports";
import { formatByteLength } from "./format-bytes";
import { classifyVaultMediaKind } from "./vault-media-kind";

export type VaultFileTileProps = Readonly<{
  item: QuarantineItem;
  ports: QuarantinePorts;
  busy?: boolean;
  selected?: boolean;
  layout?: "grid" | "list";
  onPreview: (item: QuarantineItem) => void;
  onExport: (item: QuarantineItem) => void;
  onDiscard: (item: QuarantineItem) => void;
  onSendToChat?: (item: QuarantineItem) => void;
  sendToChatDisabled?: boolean;
  /** GA1e — product label for send-to-chat. */
  sendToChatLabel?: string;
  onFavoriteHonesty?: (item: QuarantineItem) => void;
  labChrome?: ReactNode;
}>;

export function VaultFileTile(props: VaultFileTileProps) {
  const kind = classifyVaultMediaKind(props.item.mimeType);
  const [thumbUrl, setThumbUrl] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;
    const canThumb = props.item.allowPreview && (kind === "image" || kind === "video");
    if (!canThumb) {
      setThumbUrl(null);
      return;
    }
    void (async () => {
      const result = await props.ports.createPreviewObjectUrl(props.item.id);
      if (!active) {
        if (result.ok) {
          props.ports.revokePreviewObjectUrl(result.objectUrl);
        }
        return;
      }
      if (!result.ok) {
        setThumbUrl(null);
        return;
      }
      objectUrl = result.objectUrl;
      setThumbUrl(result.objectUrl);
    })();
    return () => {
      active = false;
      if (objectUrl) {
        props.ports.revokePreviewObjectUrl(objectUrl);
      }
    };
  }, [props.item.id, props.item.allowPreview, kind, props.ports]);

  const layout = props.layout ?? "grid";

  return (
    <li
      className={[
        "vault-file-tile vault-file-tile--pb8v1 vault-media-tile--ffw1 pt-quarantine-row",
        layout === "list" ? "vault-file-tile--list" : null,
        props.selected ? "vault-file-tile--selected" : null,
      ].filter(Boolean).join(" ")}
      data-testid="quarantine-item"
      data-availability={props.item.contentAvailabilityState}
      data-kind={kind}
      data-selected={props.selected ? "true" : "false"}
      data-layout={layout}
      data-obscur-visual={`${HUMAN_FIRST_HFR18_STAMP} ${FILES_FACES_WAVE1_STAMP} pb8v1`}
      data-pb8v1="pb8v1"
      data-files-faces={FILES_FACES_WAVE1_STAMP}
    >
      <div className="vault-file-tile-badges" aria-hidden>
        <span className="vault-file-tile-badge vault-file-tile-badge--local">Local</span>
        {kind === "video" || kind === "audio" ? (
          <span className="vault-file-tile-badge vault-file-tile-badge--kind">
            {kind}
          </span>
        ) : null}
      </div>

      <button
        type="button"
        className="vault-file-tile-menu"
        data-testid="vault-file-tile-menu"
        aria-label="Tile actions"
        onClick={() => setMenuOpen((open) => !open)}
      >
        ⋯
      </button>

      {menuOpen ? (
        <div className="vault-file-tile-menu-panel" data-testid="vault-file-tile-menu-panel">
          {props.onFavoriteHonesty ? (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                props.onFavoriteHonesty?.(props.item);
              }}
            >
              Favorite
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              props.onExport(props.item);
            }}
          >
            Export decrypted copy…
          </button>
          {props.onSendToChat ? (
            <button
              type="button"
              disabled={props.sendToChatDisabled === true || props.busy}
              onClick={() => {
                setMenuOpen(false);
                props.onSendToChat?.(props.item);
              }}
            >
              {props.sendToChatLabel ?? "Send to chat"}
            </button>
          ) : null}
          <button
            type="button"
            className="vault-file-tile-menu-danger"
            onClick={() => {
              setMenuOpen(false);
              props.onDiscard(props.item);
            }}
          >
            Delete local
          </button>
        </div>
      ) : null}

      <button
        type="button"
        className="vault-file-tile-stage"
        data-testid="vault-file-tile-stage"
        disabled={!props.item.allowPreview || props.busy}
        onClick={() => props.onPreview(props.item)}
      >
        {thumbUrl ? (
          <img
            src={thumbUrl}
            alt=""
            className="vault-file-tile-thumb"
            data-testid="vault-file-tile-thumb"
          />
        ) : (
          <span className="vault-file-tile-kind" data-testid="vault-file-tile-kind">
            {kind === "image" ? "Image" : kind === "video" ? "Video" : kind === "audio" ? "Audio" : "File"}
          </span>
        )}
        {kind === "video" ? (
          <span className="vault-file-tile-play" aria-hidden>▶</span>
        ) : null}
      </button>

      <div className="vault-file-tile-meta">
        <span className="pt-quarantine-name" data-testid="quarantine-item-filename">
          {props.item.fileName}
        </span>
        <span data-testid="quarantine-item-meta" className="muted vault-file-tile-size">
          {formatByteLength(props.item.byteLength)}
          {props.item.allowPreview ? " · preview ok" : " · preview denied"}
        </span>
      </div>

      <div
        className={
          layout === "grid"
            ? "vault-file-tile-actions vault-file-tile-actions--menu-only"
            : "vault-file-tile-actions"
        }
      >
        <Button
          type="button"
          size="sm"
          data-testid="quarantine-preview"
          disabled={!props.item.allowPreview || props.busy}
          onClick={() => props.onPreview(props.item)}
        >
          Preview
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-export"
          disabled={props.busy}
          onClick={() => props.onExport(props.item)}
        >
          Export
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-discard"
          disabled={props.busy}
          onClick={() => props.onDiscard(props.item)}
        >
          Discard
        </Button>
        {props.onSendToChat ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-send-chat"
            disabled={props.sendToChatDisabled === true || props.busy}
            onClick={() => props.onSendToChat?.(props.item)}
          >
            {props.sendToChatLabel ?? "Send to chat"}
          </Button>
        ) : null}
      </div>
      {props.labChrome ? (
        <div className="vault-file-tile-lab">{props.labChrome}</div>
      ) : null}
    </li>
  );
}
