/**
 * U9 / PB8V1 — offline emoji pack picker (beta.7 densify).
 * Cue: old-composer-emoji-picker.png · ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Search rewrite.
 */

import { useMemo, useState } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  filterOfflineEmojiCatalog,
  listOfflineEmojiByCategory,
  OFFLINE_EMOJI_CATEGORIES,
  OFFLINE_EMOJI_PACKS,
  OFFLINE_QUICK_EMOJI_ENTRIES,
  OFFLINE_UNICODE_EMOJI_CATALOG,
  pushOfflineEmojiRecent,
  readOfflineEmojiRecent,
  type OfflineEmojiCategoryId,
  type OfflineEmojiPackId,
} from "../private-trust/chrome/offline-emoji-pack";

export type ComposerOfflineEmojiPickerProps = Readonly<{
  onSelect: (emoji: string) => void;
  disabled?: boolean;
  open?: boolean;
  onClose?: () => void;
  searchPlaceholder?: string;
  packUnicodeLabel?: string;
  packQuickLabel?: string;
  packRecentLabel?: string;
  emptyLabel?: string;
  moodLabel?: string;
  closeLabel?: string;
}>;

export function ComposerOfflineEmojiPicker(props: ComposerOfflineEmojiPickerProps) {
  const disabled = props.disabled === true;
  const [query, setQuery] = useState("");
  const [packId, setPackId] = useState<OfflineEmojiPackId>("unicode");
  const [categoryId, setCategoryId] = useState<OfflineEmojiCategoryId>("smileys");
  const [recent, setRecent] = useState<ReadonlyArray<string>>(() => readOfflineEmojiRecent());
  const [preview, setPreview] = useState<string>("🙂");

  const packLabels: Record<OfflineEmojiPackId, string> = {
    unicode: props.packUnicodeLabel ?? "Unicode",
    quick: props.packQuickLabel ?? "Quick",
    recent: props.packRecentLabel ?? "Recent",
  };

  const visible = useMemo(() => {
    if (packId === "quick") {
      return filterOfflineEmojiCatalog(OFFLINE_QUICK_EMOJI_ENTRIES, query);
    }
    if (packId === "recent") {
      return filterOfflineEmojiCatalog(
        listOfflineEmojiByCategory("recent", recent),
        query,
      );
    }
    if (query.trim()) {
      return filterOfflineEmojiCatalog(OFFLINE_UNICODE_EMOJI_CATALOG, query);
    }
    return listOfflineEmojiByCategory(categoryId, recent);
  }, [packId, query, categoryId, recent]);

  const categoryLabel = OFFLINE_EMOJI_CATEGORIES.find((row) => row.id === categoryId)?.label
    ?? "Smileys & People";

  const sectionTitle = packId === "quick"
    ? packLabels.quick
    : packId === "recent" || categoryId === "recent"
      ? packLabels.recent
      : query.trim()
        ? "Search"
        : categoryLabel;

  if (props.open === false) {
    return null;
  }

  return (
    <div
      className={cn(
        "pt-composer-offline-emoji composer-offline-emoji-picker composer-offline-emoji-picker--pb8v1",
        "overflow-hidden rounded-[24px] border border-border/60 bg-card/95 shadow-2xl backdrop-blur-xl",
      )}
      data-testid="composer-offline-emoji-picker"
      data-u9-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      data-pack={packId}
      role="dialog"
      aria-label="Emoji pack"
    >
      <div className="composer-offline-emoji-picker-toolbar">
        <div
          className="composer-offline-emoji-pack-tabs"
          role="tablist"
          aria-label="Emoji packs"
        >
          {OFFLINE_EMOJI_PACKS.map((pack) => (
            <button
              key={pack.id}
              type="button"
              role="tab"
              aria-selected={packId === pack.id}
              className={cn(
                "composer-offline-emoji-pack-tab",
                packId === pack.id ? "is-active" : null,
              )}
              data-testid="composer-emoji-pack-tab"
              data-pack={pack.id}
              disabled={disabled}
              onClick={() => {
                setPackId(pack.id);
                if (pack.id === "recent") {
                  setCategoryId("recent");
                } else if (pack.id === "unicode" && categoryId === "recent") {
                  setCategoryId("smileys");
                }
              }}
            >
              {packLabels[pack.id]}
            </button>
          ))}
        </div>
        {props.onClose ? (
          <button
            type="button"
            className="composer-offline-emoji-close"
            data-testid="composer-emoji-strip-close"
            disabled={disabled}
            aria-label={props.closeLabel ?? "Close"}
            onClick={props.onClose}
          >
            {props.closeLabel ?? "Close"}
          </button>
        ) : null}
      </div>

      <label className="composer-offline-emoji-search">
        <span className="sr-only">{props.searchPlaceholder ?? "Search emojis…"}</span>
        <span className="composer-offline-emoji-search-icon" aria-hidden>⌕</span>
        <input
          type="search"
          value={query}
          disabled={disabled}
          placeholder={props.searchPlaceholder ?? "Search emojis…"}
          data-testid="composer-emoji-search"
          onChange={(event) => {
            setQuery(event.target.value);
          }}
        />
      </label>

      {packId === "unicode" && !query.trim() ? (
        <div
          className="composer-offline-emoji-categories"
          role="tablist"
          aria-label="Emoji categories"
        >
          {OFFLINE_EMOJI_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              title={category.label}
              aria-label={category.label}
              aria-selected={categoryId === category.id}
              className={cn(
                "composer-offline-emoji-category",
                categoryId === category.id ? "is-active" : null,
              )}
              data-testid="composer-emoji-category"
              data-category={category.id}
              disabled={disabled}
              onClick={() => {
                setCategoryId(category.id);
                if (category.id === "recent") {
                  setPackId("recent");
                } else if (packId !== "unicode") {
                  setPackId("unicode");
                }
              }}
            >
              <span aria-hidden>{category.icon}</span>
            </button>
          ))}
        </div>
      ) : null}

      <p className="composer-offline-emoji-section" data-testid="composer-emoji-section">
        {sectionTitle}
      </p>

      <div
        className="pt-composer-offline-emoji-grid composer-offline-emoji-grid"
        data-testid="composer-emoji-grid"
        role="listbox"
        aria-label={categoryLabel}
      >
        {visible.length === 0 ? (
          <p
            className="composer-offline-emoji-empty"
            data-testid="composer-emoji-empty"
          >
            {props.emptyLabel ?? "No emojis match"}
          </p>
        ) : (
          visible.map((row) => (
            <button
              key={`${row.category}-${row.glyph}`}
              type="button"
              role="option"
              className="composer-offline-emoji-cell"
              data-testid="composer-offline-emoji"
              data-emoji={row.glyph}
              disabled={disabled}
              onMouseEnter={() => {
                setPreview(row.glyph);
              }}
              onFocus={() => {
                setPreview(row.glyph);
              }}
              onClick={() => {
                const nextRecent = pushOfflineEmojiRecent(row.glyph);
                setRecent(nextRecent);
                setPreview(row.glyph);
                props.onSelect(row.glyph);
              }}
            >
              {row.glyph}
            </button>
          ))
        )}
      </div>

      <div
        className="composer-offline-emoji-mood"
        data-testid="composer-emoji-mood"
      >
        <span className="composer-offline-emoji-mood-preview" aria-hidden>{preview}</span>
        <span className="composer-offline-emoji-mood-label">
          {props.moodLabel ?? "What's your mood?"}
        </span>
      </div>
    </div>
  );
}
