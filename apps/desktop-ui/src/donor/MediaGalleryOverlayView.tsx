/**
 * U2 — presentational media gallery overlay (PWA media-gallery donor pattern).
 * Props only · no Next/Image · no voice-note metadata owners · ≠ AV invent · ≠ Soft L3 invent.
 */

import { useEffect, useMemo, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";

export type MediaGalleryKind = "image" | "video" | "other";

export type MediaGalleryItem = Readonly<{
  id: string;
  label: string;
  kind: MediaGalleryKind;
  previewUrl?: string | null;
  allowPreview: boolean;
}>;

export type MediaGalleryFilter = "all" | "image" | "video" | "other";

export type MediaGalleryOverlayViewProps = Readonly<{
  open: boolean;
  title?: string;
  subtitle?: string;
  items: ReadonlyArray<MediaGalleryItem>;
  onClose: () => void;
  onSelect?: (id: string) => void;
}>;

const kindOfMime = (mimeType: string): MediaGalleryKind => {
  const mime = mimeType.trim().toLowerCase();
  if (mime.startsWith("image/")) {
    return "image";
  }
  if (mime.startsWith("video/")) {
    return "video";
  }
  return "other";
};

export const mediaGalleryKindFromMime = kindOfMime;

export function MediaGalleryOverlayView(props: MediaGalleryOverlayViewProps) {
  const [filter, setFilter] = useState<MediaGalleryFilter>("all");

  useEffect(() => {
    if (!props.open) {
      return;
    }
    setFilter("all");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        props.onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [props.open, props.onClose]);

  const filtered = useMemo(() => {
    if (filter === "all") {
      return props.items;
    }
    return props.items.filter((item) => item.kind === filter);
  }, [filter, props.items]);

  const counts = useMemo(() => ({
    all: props.items.length,
    image: props.items.filter((item) => item.kind === "image").length,
    video: props.items.filter((item) => item.kind === "video").length,
    other: props.items.filter((item) => item.kind === "other").length,
  }), [props.items]);

  if (!props.open) {
    return null;
  }

  return (
    <div
      className="media-gallery-overlay"
      data-testid="media-gallery-overlay"
      data-u2-donor="true"
      onPointerDown={props.onClose}
    >
      <div
        className="media-gallery-panel"
        data-testid="media-gallery-panel"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <header className="media-gallery-header">
          <div>
            <strong data-testid="media-gallery-title">{props.title ?? "Media"}</strong>
            {props.subtitle ? (
              <p className="muted" data-testid="media-gallery-subtitle">{props.subtitle}</p>
            ) : null}
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-gallery-close"
            onClick={props.onClose}
          >
            Close
          </Button>
        </header>

        <div className="media-gallery-filters" role="tablist" aria-label="Media filters">
          {(["all", "image", "video", "other"] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={filter === id}
              data-testid={`media-gallery-filter-${id}`}
              className={cn(
                "media-gallery-filter",
                filter === id && "media-gallery-filter-active",
              )}
              onClick={() => setFilter(id)}
            >
              {id}
              <span className="media-gallery-filter-count">{counts[id]}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="muted" data-testid="media-gallery-empty">No media in this filter</p>
        ) : (
          <ul className="media-gallery-grid" data-testid="media-gallery-grid">
            {filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="media-gallery-tile"
                  data-testid="media-gallery-tile"
                  data-kind={item.kind}
                  data-allow-preview={item.allowPreview ? "true" : "false"}
                  disabled={!item.allowPreview}
                  onClick={() => props.onSelect?.(item.id)}
                >
                  {item.previewUrl && item.allowPreview ? (
                    <img src={item.previewUrl} alt="" className="media-gallery-thumb" />
                  ) : (
                    <span className="media-gallery-kind-label">{item.kind}</span>
                  )}
                  <span className="media-gallery-tile-label">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
