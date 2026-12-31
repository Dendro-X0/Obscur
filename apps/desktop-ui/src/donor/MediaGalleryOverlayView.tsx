/**
 * U2 / VMG1 / PB8V1 — presentational media gallery overlay (beta.7 densify).
 * Props only · no Next/Image · ≠ AV invent · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { useEffect, useMemo, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type MediaGalleryKind = "image" | "video" | "other";

export type MediaGalleryItem = Readonly<{
  id: string;
  label: string;
  kind: MediaGalleryKind;
  previewUrl?: string | null;
  allowPreview: boolean;
}>;

export type MediaGalleryFilter = "all" | "image" | "video" | "other";

const FILTER_LABEL: Readonly<Record<MediaGalleryFilter, string>> = {
  all: "All",
  image: "Images",
  video: "Videos",
  other: "Other",
};

export type MediaGalleryOverlayViewProps = Readonly<{
  open: boolean;
  title?: string;
  subtitle?: string;
  emptyHint?: string;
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
      className="media-gallery-overlay media-gallery-overlay--pb8v1"
      data-testid="media-gallery-overlay"
      data-u2-donor="true"
      data-obscur-visual={`vmg1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      onPointerDown={props.onClose}
    >
      <div
        className={cn(
          "media-gallery-panel media-gallery-panel--vmg1 media-gallery-panel--pb8v1",
          "rounded-[24px] border border-border/60 bg-card/95 shadow-2xl backdrop-blur-xl",
        )}
        data-testid="media-gallery-panel"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <header className="media-gallery-header flex items-start justify-between gap-3 p-4 pb-2">
          <div>
            <strong
              className="text-lg font-bold tracking-tight"
              data-testid="media-gallery-title"
            >
              {props.title ?? "Media"}
            </strong>
            {props.subtitle ? (
              <p className="muted mt-1 text-sm" data-testid="media-gallery-subtitle">
                {props.subtitle}
              </p>
            ) : null}
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="rounded-full"
            data-testid="media-gallery-close"
            onClick={props.onClose}
          >
            Close
          </Button>
        </header>

        <div
          className="media-gallery-filters flex flex-wrap gap-1.5 px-4 pb-3"
          role="tablist"
          aria-label="Media filters"
        >
          {(["all", "image", "video", "other"] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={filter === id}
              data-testid={`media-gallery-filter-${id}`}
              className={cn(
                "media-gallery-filter rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide transition-colors",
                filter === id
                  ? "media-gallery-filter-active border-foreground/20 bg-foreground text-background"
                  : "border-border/70 text-muted-foreground hover:bg-muted/50",
              )}
              onClick={() => setFilter(id)}
            >
              {FILTER_LABEL[id]}
              <span className="media-gallery-filter-count ml-1 opacity-80">{counts[id]}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="muted media-gallery-empty px-4 pb-4" data-testid="media-gallery-empty">
            {props.emptyHint ?? "No media in this filter"}
          </p>
        ) : (
          <ul
            className="media-gallery-grid grid grid-cols-2 gap-2 p-4 pt-0 sm:grid-cols-3"
            data-testid="media-gallery-grid"
          >
            {filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={cn(
                    "media-gallery-tile flex w-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-muted/30 text-left transition-colors",
                    "hover:border-border hover:bg-muted/50 disabled:opacity-50",
                  )}
                  data-testid="media-gallery-tile"
                  data-kind={item.kind}
                  data-allow-preview={item.allowPreview ? "true" : "false"}
                  disabled={!item.allowPreview}
                  onClick={() => props.onSelect?.(item.id)}
                >
                  {item.previewUrl && item.allowPreview ? (
                    <img src={item.previewUrl} alt="" className="media-gallery-thumb aspect-square w-full object-cover" />
                  ) : (
                    <span className="media-gallery-kind-label flex aspect-square items-center justify-center text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                      {FILTER_LABEL[item.kind === "other" ? "other" : item.kind]}
                    </span>
                  )}
                  <span className="media-gallery-tile-label truncate px-2 py-1.5 text-[11px] font-medium">
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
